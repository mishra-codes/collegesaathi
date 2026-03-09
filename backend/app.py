from flask import Flask, request, jsonify
from flask_cors import CORS



import pymysql
pymysql.install_as_MySQLdb()
import MySQLdb

app = Flask(__name__)
CORS(app)

CORS(app, resources={r"/*": {"origins": "*"}})

# DATABASE CONNECTION
db = MySQLdb.connect(
    host="localhost",
    user="root",
    passwd="8203",
    db="clgsaathi_db"
)

# ========================
# HOME ROUTE
# ========================
@app.route('/')
def home():
    return "Flask Backend Running Successfully!"

# ========================
# GET ALL STUDENTS
# ========================
@app.route('/students', methods=['GET'])
def get_students():
    cursor = db.cursor()
    cursor.execute("SELECT * FROM student")
    data = cursor.fetchall()

    students = []
    for row in data:
        students.append({
            "id": row[0],
            "name": row[1],
            "className": row[2],
            "rollNo": row[3],
            "phoneNumber": row[4],
            "email": row[5],
            "status": row[6]
        })

    return jsonify(students)

# ========================
# ADD STUDENT API
# ========================
@app.route('/students', methods=['POST'])
def add_student():
    data = request.get_json(force=True)

    name = data['name']
    className = data['className']
    rollNo = data['rollNo']
    phoneNumber = data['phoneNumber']
    email = data['email']
    status = data['status']

    cursor = db.cursor()

    # CHECK DUPLICATE ROLL NO
    cursor.execute("SELECT * FROM student WHERE rollNo=%s", (rollNo,))
    if cursor.fetchone():
        return jsonify({"error":"Roll Number already exists"}), 400

    # CHECK DUPLICATE PHONE
    cursor.execute("SELECT * FROM student WHERE phoneNumber=%s", (phoneNumber,))
    if cursor.fetchone():
        return jsonify({"error":"Phone Number already exists"}), 400

    # CHECK DUPLICATE EMAIL
    cursor.execute("SELECT * FROM student WHERE email=%s", (email,))
    if cursor.fetchone():
        return jsonify({"error":"Email already exists"}), 400

    # INSERT IF UNIQUE
    cursor.execute("""
        INSERT INTO student(name,className,rollNo,phoneNumber,email,status)
        VALUES (%s,%s,%s,%s,%s,%s)
    """,(name,className,rollNo,phoneNumber,email,status))

    db.commit()

    return jsonify({"message":"Student Added Successfully"})

# ========================
# UPDATE STUDENT API
# ========================
@app.route('/students/<int:id>', methods=['PUT'])
def update_student(id):

    data = request.get_json(force=True)

    name = data['name']
    className = data['className']
    rollNo = data['rollNo']
    phoneNumber = data['phoneNumber']
    email = data['email']
    status = data['status']

    cursor = db.cursor()

    # CHECK DUPLICATE ROLL NO
    cursor.execute("SELECT * FROM student WHERE rollNo=%s AND id!=%s",(rollNo,id))
    if cursor.fetchone():
        return jsonify({"error":"Roll Number already exists"}),400

    # CHECK DUPLICATE PHONE
    cursor.execute("SELECT * FROM student WHERE phoneNumber=%s AND id!=%s",(phoneNumber,id))
    if cursor.fetchone():
        return jsonify({"error":"Phone Number already exists"}),400

    # CHECK DUPLICATE EMAIL
    cursor.execute("SELECT * FROM student WHERE email=%s AND id!=%s",(email,id))
    if cursor.fetchone():
        return jsonify({"error":"Email already exists"}),400

    cursor.execute("""
        UPDATE student
        SET name=%s,className=%s,rollNo=%s,
        phoneNumber=%s,email=%s,status=%s
        WHERE id=%s
    """,(name,className,rollNo,phoneNumber,email,status,id))

    db.commit()

    return jsonify({"message":"Student Updated Successfully"})


# ========================
# DELETE STUDENT
# ========================
@app.route('/students/<int:id>', methods=['DELETE'])
def delete_student(id):
    cursor = db.cursor()
    cursor.execute("DELETE FROM student WHERE id=%s", (id,))
    db.commit()

    return jsonify({"message": "Student Deleted Successfully"})


if __name__ == '__main__':
    app.run(debug=True)