from flask import Blueprint, request, jsonify
from models import db, Livro

bp = Blueprint("livros", __name__)

@bp.route("/livros", methods=["POST"])
def criar_livro():
    livro = Livro(**request.json)
    db.session.add(livro)
    db.session.commit()
    return jsonify(livro.to_dict()), 201

@bp.route("/livros", methods=["GET"])
def listar():
    return jsonify([l.to_dict() for l in Livro.query.all()])

@bp.route("/livros/<int:id>", methods=["GET"])
def buscar(id):
    return jsonify(Livro.query.get_or_404(id).to_dict())

@bp.route("/livros/<int:id>", methods=["PUT"])
def atualizar(id):
    livro = Livro.query.get_or_404(id)
    for k,v in request.json.items():
        setattr(livro,k,v)
    db.session.commit()
    return jsonify(livro.to_dict())

@bp.route("/livros/<int:id>", methods=["DELETE"])
def excluir(id):
    livro = Livro.query.get_or_404(id)
    db.session.delete(livro)
    db.session.commit()
    return jsonify({"mensagem":"Livro excluído"})
