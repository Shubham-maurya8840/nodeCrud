const db = require("../config/db");

exports.index = (req, res) => {
    db.query("SELECT * FROM users", (err, rows) => {
        if (err) throw err;
        res.render("index", { users: rows });
    });
};

exports.addPage = (req, res) => {
    res.render("add");
};

exports.store = (req, res) => {
    const { name, email, age } = req.body;

    db.query(
        "INSERT INTO users(name,email,age) VALUES(?,?,?)",
        [name, email, age],
        () => {
            res.redirect("/");
        }
    );
};

exports.editPage = (req, res) => {
    db.query(
        "SELECT * FROM users WHERE id=?",
        [req.params.id],
        (err, rows) => {
            res.render("edit", { user: rows[0] });
        }
    );
};

exports.update = (req, res) => {
    const { name, email, age } = req.body;

    db.query(
        "UPDATE users SET name=?,email=?,age=? WHERE id=?",
        [name, email, age, req.params.id],
        () => {
            res.redirect("/");
        }
    );
};

exports.destroy = (req, res) => {
    db.query(
        "DELETE FROM users WHERE id=?",
        [req.params.id],
        () => {
            res.redirect("/");
        }
    );
};