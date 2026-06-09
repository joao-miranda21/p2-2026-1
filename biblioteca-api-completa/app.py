from flask import Flask, render_template
from models import db
from routes import bp

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///biblioteca.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

with app.app_context():
    db.create_all()

app.register_blueprint(bp)

@app.route("/")
def home():
    return render_template("home.html")

@app.route("/cadastrar")
def cadastrar():
    return render_template("cadastrar.html")

@app.route("/gerenciar")
def gerenciar():
    return render_template("gerenciar.html")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)