from flask import Flask, jsonify, request


app = Flask(__name__)

items = [
    {"id": 1, "name": "Apple"},
    {"id": 2, "name": "Banana"},
]


@app.route("/")
def hello_world():
    return "Hello, world"


@app.route("/about")
def about():
    return "This is the about page"


@app.route("/contact")
def contact():
    return "Contact us at example@example.com"


@app.route("/hello/<name>")
def hello_name(name):
    return f"Hello, {name}"


@app.route("/api/status")
def api_status():
    return jsonify(status="ok", message="Flask app is running")


@app.route("/api/items", methods=["GET"])
def get_items():
    return jsonify(items)


@app.route("/api/items", methods=["POST"])
def create_item():
    data = request.get_json(silent=True) or {}
    name = data.get("name")

    if not name:
        return jsonify(error="Field 'name' is required"), 400

    new_item = {
        "id": max((item["id"] for item in items), default=0) + 1,
        "name": name,
    }
    items.append(new_item)
    return jsonify(new_item), 201


@app.route("/api/items/<int:item_id>", methods=["PUT"])
def update_item(item_id):
    data = request.get_json(silent=True) or {}
    name = data.get("name")

    if not name:
        return jsonify(error="Field 'name' is required"), 400

    for item in items:
        if item["id"] == item_id:
            item["name"] = name
            return jsonify(item)

    return jsonify(error="Item not found"), 404


@app.route("/api/items/<int:item_id>", methods=["DELETE"])
def delete_item(item_id):
    for index, item in enumerate(items):
        if item["id"] == item_id:
            deleted_item = items.pop(index)
            return jsonify(message="Item deleted", item=deleted_item)

    return jsonify(error="Item not found"), 404


if __name__ == "__main__":
    app.run(debug=True)
