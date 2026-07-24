from flask import Flask, request, jsonify, send_from_directory
from datetime import datetime, timedelta
import json
import os

app = Flask(__name__, static_folder='static', static_url_path='/static')
DATA_DIR = 'data'
LOCALES_DIR = 'locales'

os.makedirs(DATA_DIR, exist_ok=True)
os.makedirs(LOCALES_DIR, exist_ok=True)

# ---------- Carregar traduções ----------
def load_locale(lang='pt-br'):
    if lang not in ['pt-br', 'en']:
        lang = 'pt-br'
    file_path = os.path.join(LOCALES_DIR, f'{lang}.json')
    if not os.path.exists(file_path):
        default_locale = {
            "app_name": "HabitFlow",
            "subtitle": "Transforme seus dias com pequenos passos.",
            "total": "Total",
            "done_today": "Feitos Hoje",
            "best_streak": "Melhor Ofensiva",
            "add_habit": "Adicionar",
            "new_habit_placeholder": "Ex: Beber 2L de água",
            "category": "Categoria",
            "filter": "Filtrar",
            "all": "Todas",
            "checkin": "Check-in",
            "progress_weekly": "Progresso Semanal",
            "history_monthly": "Histórico Mensal",
            "edit_name": "Editar nome",
            "delete": "Excluir",
            "confirm_delete": "Excluir hábito?",
            "confirm_delete_msg": "Tem certeza que deseja remover este hábito? Esta ação não pode ser desfeita.",
            "cancel": "Cancelar",
            "welcome": "Bem-vindo ao HabitFlow!",
            "welcome_msg": "Para começar, digite seu nome e e-mail.",
            "name": "Nome",
            "email": "E-mail",
            "start": "Começar",
            "login_title": "Entrar no HabitFlow",
            "login_msg": "Digite seu PIN de 4 dígitos para acessar.",
            "pin": "PIN",
            "login": "Entrar",
            "register": "Cadastrar",
            "register_msg": "Crie seu PIN de 4 dígitos para começar.",
            "export_data": "Exportar Dados",
            "export_csv": "CSV",
            "export_xlsx": "Excel",
            "share": "Compartilhar",
            "share_msg": "Compartilhe seu progresso!",
            "logout": "Sair",
            "error": "Erro",
            "success": "Sucesso",
            "no_habits": "Nenhum hábito encontrado.",
            "all_categories": "Todas",
            "dashboard": "Dashboard",
            "profile": "Perfil",
            "settings": "Configurações",
            "save": "Salvar Alterações",
            "language": "Idioma / Language",
            "lang_hint": "O idioma será alterado após recarregar a página.",
            "theme": "Alternar Tema"
        }
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(default_locale, f, indent=2, ensure_ascii=False)
        return default_locale
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except:
        return load_locale(lang)

# ---------- Usuários ----------
def load_users():
    path = os.path.join(DATA_DIR, 'users.json')
    if not os.path.exists(path):
        default = {"users": []}
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(default, f, indent=2)
        return default
    with open(path, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_users(users_data):
    with open(os.path.join(DATA_DIR, 'users.json'), 'w', encoding='utf-8') as f:
        json.dump(users_data, f, indent=2)

def load_user_data(pin):
    path = os.path.join(DATA_DIR, f'user_{pin}.json')
    if not os.path.exists(path):
        default = {"user": {"name": "", "email": ""}, "habits": [], "next_id": 1}
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(default, f, indent=2)
        return default
    with open(path, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_user_data(pin, data):
    with open(os.path.join(DATA_DIR, f'user_{pin}.json'), 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2)

# ---------- Helpers ----------
def calc_streak(history):
    if not history:
        return 0
    today = datetime.now().date()
    history_set = set(history)
    streak = 0
    check_date = today
    while check_date.strftime('%Y-%m-%d') in history_set:
        streak += 1
        check_date -= timedelta(days=1)
    return streak

def get_current_user():
    pin = request.headers.get('X-User-PIN')
    if not pin:
        return None, None
    users = load_users()
    user = next((u for u in users['users'] if u['pin'] == pin), None)
    if not user:
        return None, None
    return pin, user

# ---------- Rotas ----------
@app.route('/')
def serve_index():
    return send_from_directory('static', 'index.html')

@app.route('/sw.js')
def service_worker():
    return send_from_directory('static', 'sw.js', mimetype='application/javascript')

@app.route('/manifest.json')
def manifest():
    return send_from_directory('static', 'manifest.json', mimetype='application/json')

@app.route('/api/locale')
def get_locale():
    lang = request.args.get('lang', 'pt-br')
    return jsonify(load_locale(lang))

# --- Autenticação ---
@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    pin = data.get('pin')
    name = data.get('name')
    if not pin or not name:
        return jsonify({"error": "PIN e nome são obrigatórios"}), 400
    users = load_users()
    existing = next((u for u in users['users'] if u['pin'] == pin), None)
    if existing:
        return jsonify({"error": "PIN já cadastrado. Tente outro."}), 400
    new_user = {"pin": pin, "name": name}
    users['users'].append(new_user)
    save_users(users)
    save_user_data(pin, {"user": {"name": name, "email": ""}, "habits": [], "next_id": 1})
    return jsonify({"pin": pin, "name": name})

@app.route('/api/auth/verify', methods=['POST'])
def verify_login():
    data = request.json
    pin = data.get('pin')
    if not pin:
        return jsonify({"error": "PIN é obrigatório"}), 400
    users = load_users()
    user = next((u for u in users['users'] if u['pin'] == pin), None)
    if not user:
        return jsonify({"error": "PIN inválido"}), 401
    return jsonify({"pin": pin, "name": user['name']})

@app.route('/api/auth/logout', methods=['POST'])
def logout():
    return jsonify({"message": "Logout realizado"})

# --- Usuário ---
@app.route('/api/user', methods=['GET'])
def get_user():
    pin, user = get_current_user()
    if not pin:
        return jsonify({"error": "Não autenticado"}), 401
    data = load_user_data(pin)
    return jsonify(data['user'])

@app.route('/api/user', methods=['POST'])
def update_user():
    pin, user = get_current_user()
    if not pin:
        return jsonify({"error": "Não autenticado"}), 401
    data = load_user_data(pin)
    user_data = request.json
    if 'name' in user_data:
        data['user']['name'] = user_data['name']
    if 'email' in user_data:
        data['user']['email'] = user_data['email']
    save_user_data(pin, data)
    return jsonify(data['user'])

# --- Hábitos ---
@app.route('/api/habits', methods=['GET'])
def get_habits():
    pin, user = get_current_user()
    if not pin:
        return jsonify({"error": "Não autenticado"}), 401
    data = load_user_data(pin)
    habits = data['habits']
    today = datetime.now().strftime('%Y-%m-%d')
    for habit in habits:
        habit['streak'] = calc_streak(habit.get('history', []))
        habit['done_today'] = today in habit.get('history', [])
    habits.sort(key=lambda h: h.get('order', h['id']))
    return jsonify(habits)

@app.route('/api/habits', methods=['POST'])
def add_habit():
    pin, user = get_current_user()
    if not pin:
        return jsonify({"error": "Não autenticado"}), 401
    data = load_user_data(pin)
    name = request.json.get('name')
    category = request.json.get('category', 'Geral')
    if not name:
        return jsonify({"error": "Nome é obrigatório"}), 400
    new_habit = {
        "id": data['next_id'],
        "name": name,
        "category": category,
        "order": len(data['habits']),
        "history": []
    }
    data['habits'].append(new_habit)
    data['next_id'] += 1
    save_user_data(pin, data)
    return jsonify(new_habit), 201

@app.route('/api/habits/<int:habit_id>', methods=['PUT'])
def update_habit(habit_id):
    pin, user = get_current_user()
    if not pin:
        return jsonify({"error": "Não autenticado"}), 401
    data = load_user_data(pin)
    habit = next((h for h in data['habits'] if h['id'] == habit_id), None)
    if not habit:
        return jsonify({"error": "Hábito não encontrado"}), 404
    updates = request.json
    if 'name' in updates:
        habit['name'] = updates['name']
    if 'category' in updates:
        habit['category'] = updates['category']
    save_user_data(pin, data)
    return jsonify(habit)

@app.route('/api/habits/<int:habit_id>', methods=['DELETE'])
def delete_habit(habit_id):
    pin, user = get_current_user()
    if not pin:
        return jsonify({"error": "Não autenticado"}), 401
    data = load_user_data(pin)
    data['habits'] = [h for h in data['habits'] if h['id'] != habit_id]
    for idx, h in enumerate(data['habits']):
        h['order'] = idx
    save_user_data(pin, data)
    return jsonify({"message": "Deletado"}), 200

@app.route('/api/habits/<int:habit_id>/toggle', methods=['POST'])
def toggle_habit(habit_id):
    pin, user = get_current_user()
    if not pin:
        return jsonify({"error": "Não autenticado"}), 401
    data = load_user_data(pin)
    today = datetime.now().strftime('%Y-%m-%d')
    habit = next((h for h in data['habits'] if h['id'] == habit_id), None)
    if not habit:
        return jsonify({"error": "Hábito não encontrado"}), 404
    if today in habit['history']:
        habit['history'].remove(today)
        action = 'unchecked'
    else:
        habit['history'].append(today)
        action = 'checked'
    save_user_data(pin, data)
    return jsonify({
        "id": habit_id,
        "action": action,
        "streak": calc_streak(habit['history']),
        "done_today": today in habit['history']
    })

@app.route('/api/habits/check-all', methods=['POST'])
def check_all_habits():
    pin, user = get_current_user()
    if not pin:
        return jsonify({"error": "Não autenticado"}), 401
    data = load_user_data(pin)
    today = datetime.now().strftime('%Y-%m-%d')
    for habit in data['habits']:
        if today not in habit.get('history', []):
            habit.setdefault('history', []).append(today)
    save_user_data(pin, data)
    return jsonify({"message": "Todos marcados"})

@app.route('/api/habits/reorder', methods=['PUT'])
def reorder_habits():
    pin, user = get_current_user()
    if not pin:
        return jsonify({"error": "Não autenticado"}), 401
    data = load_user_data(pin)
    order_list = request.json.get('order', [])
    habit_map = {h['id']: h for h in data['habits']}
    new_habits = []
    for idx, hid in enumerate(order_list):
        if hid in habit_map:
            habit_map[hid]['order'] = idx
            new_habits.append(habit_map[hid])
    existing_ids = set(order_list)
    for h in data['habits']:
        if h['id'] not in existing_ids:
            h['order'] = len(new_habits)
            new_habits.append(h)
    data['habits'] = new_habits
    save_user_data(pin, data)
    return jsonify({"message": "Ordem atualizada"})

# --- Estatísticas ---
@app.route('/api/stats', methods=['GET'])
def get_stats():
    pin, user = get_current_user()
    if not pin:
        return jsonify({"error": "Não autenticado"}), 401
    data = load_user_data(pin)
    habits = data['habits']
    total = len(habits)
    if total == 0:
        return jsonify({"total": 0, "completed_today": 0, "labels": [], "values": [], "habits": []})
    week_offset = int(request.args.get('week_offset', 0))
    today = datetime.now().date()
    start_of_week = today - timedelta(days=today.weekday())
    start_of_week += timedelta(weeks=week_offset)
    labels = []
    values = []
    for i in range(7):
        d = start_of_week + timedelta(days=i)
        date_str = d.strftime('%Y-%m-%d')
        labels.append(date_str)
        count = sum(1 for h in habits if date_str in h.get('history', []))
        values.append(count)
    today_str = today.strftime('%Y-%m-%d')
    done_today = sum(1 for h in habits if today_str in h.get('history', []))
    return jsonify({
        "total": total,
        "completed_today": done_today,
        "labels": labels,
        "values": values,
        "habits": [{"name": h['name'], "streak": calc_streak(h.get('history', [])), "category": h.get('category', 'Geral')} for h in habits],
        "week_start": start_of_week.strftime('%Y-%m-%d'),
        "week_end": (start_of_week + timedelta(days=6)).strftime('%Y-%m-%d')
    })

# --- Calendário ---
@app.route('/api/calendar', methods=['GET'])
def get_calendar():
    pin, user = get_current_user()
    if not pin:
        return jsonify({"error": "Não autenticado"}), 401
    data = load_user_data(pin)
    habits = data['habits']
    month = int(request.args.get('month', datetime.now().month))
    year = int(request.args.get('year', datetime.now().year))
    first_day = datetime(year, month, 1)
    last_day = datetime(year, month, 1) + timedelta(days=31)
    last_day = last_day.replace(day=1) - timedelta(days=1)
    calendar_data = {}
    for d in range(1, last_day.day + 1):
        date_str = datetime(year, month, d).strftime('%Y-%m-%d')
        all_done = True
        for h in habits:
            if date_str not in h.get('history', []):
                all_done = False
                break
        calendar_data[date_str] = all_done
    return jsonify({
        "year": year,
        "month": month,
        "days": calendar_data
    })

# --- Exportar ---
@app.route('/api/export', methods=['GET'])
def export_data():
    pin, user = get_current_user()
    if not pin:
        return jsonify({"error": "Não autenticado"}), 401
    data = load_user_data(pin)
    habits = data['habits']
    format = request.args.get('format', 'csv')
    if not habits:
        return jsonify({"error": "Nenhum hábito para exportar"}), 400
    rows = []
    for habit in habits:
        for date in sorted(habit.get('history', [])):
            rows.append({
                'Hábito': habit['name'],
                'Categoria': habit.get('category', 'Geral'),
                'Data': date,
                'Streak': calc_streak(habit.get('history', []))
            })
        if not habit.get('history'):
            rows.append({
                'Hábito': habit['name'],
                'Categoria': habit.get('category', 'Geral'),
                'Data': '',
                'Streak': 0
            })
    if format == 'xlsx':
        try:
            from openpyxl import Workbook
            from openpyxl.styles import Font, PatternFill, Alignment
        except ImportError:
            return jsonify({"error": "openpyxl não instalado. Use 'pip install openpyxl'"}), 500
        wb = Workbook()
        ws = wb.active
        ws.title = 'Hábitos'
        headers = ['Hábito', 'Categoria', 'Data', 'Streak']
        for col, header in enumerate(headers, 1):
            cell = ws.cell(row=1, column=col, value=header)
            cell.font = Font(bold=True, color='FFFFFF')
            cell.fill = PatternFill(start_color='6C63FF', end_color='6C63FF', fill_type='solid')
            cell.alignment = Alignment(horizontal='center')
        for row_idx, row in enumerate(rows, 2):
            ws.cell(row=row_idx, column=1, value=row['Hábito'])
            ws.cell(row=row_idx, column=2, value=row['Categoria'])
            ws.cell(row=row_idx, column=3, value=row['Data'])
            ws.cell(row=row_idx, column=4, value=row['Streak'])
        for col in range(1, 5):
            ws.column_dimensions[chr(64+col)].width = 20
        import io
        output = io.BytesIO()
        wb.save(output)
        output.seek(0)
        from flask import make_response
        response = make_response(output.getvalue())
        response.headers['Content-Disposition'] = f'attachment; filename=habitflow_{user["name"]}_{datetime.now().strftime("%Y%m%d")}.xlsx'
        response.headers['Content-Type'] = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        return response
    else:
        import csv
        import io
        output = io.StringIO()
        writer = csv.DictWriter(output, fieldnames=['Hábito', 'Categoria', 'Data', 'Streak'])
        writer.writeheader()
        writer.writerows(rows)
        from flask import make_response
        response = make_response(output.getvalue())
        response.headers['Content-Disposition'] = f'attachment; filename=habitflow_{user["name"]}_{datetime.now().strftime("%Y%m%d")}.csv'
        response.headers['Content-Type'] = 'text/csv'
        return response

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)