document.getElementById("btn-valider").onclick = function () {

    var score = 0;
    var correctionText = "<h4>Réponses correctes :</h4><ul>";

    var correct = {
        q1: "HyperText Markup Language",
        q2: "img",
        q3: "Cascading Style Sheets",
        q4: "color",
        q5: "JavaScript",
        q6: "console.log()",
        q7: "let, var et const",
        q8: "body",
        q9: "document.getElementById()",
        q10: ".js"
    };

    var q, select, userAnswer;
    for (q in correct) {
        select = document.getElementsByName(q)[0];
        if (select.value === "") {
            alert("Veuillez répondre à toutes les questions avant de valider.");
            return;
        }
    }
    for (q in correct) {

        select = document.getElementsByName(q)[0];
        userAnswer = select.value;

        if (userAnswer === correct[q]) {
            score++;
            select.className = "form-select is-valid";
        } else {
            select.className = "form-select is-invalid";
        }

        correctionText +=
            "<li><strong>" + q.toUpperCase() + " :</strong> "
            + correct[q] + "</li>";
    }

    correctionText += "</ul>";

    var message = "";
    if (score >= 8) {
        message = "Excellent travail";
    } else if (score >= 5) {
        message = "Bon résultat";
    } else {
        message = "Résultat insuffisant";
    }

    document.getElementById("resultat").innerHTML =
        "Votre score : " + score + "/10 <br><strong>" + message + "</strong>";

    document.getElementById("corrections").innerHTML = correctionText;

    document.getElementById("btn-valider").disabled = true;
};
