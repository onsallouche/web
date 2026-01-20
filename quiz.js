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
        q7: "all",
        q8: "body",
        q9: "document.getElementById()",
        q10: ".js"
    };

    for (var q in correct) {

        var userAnswer = document.querySelector(
            "select[name='" + q + "']"
        ).value;

        if (userAnswer === correct[q]) {
            score++;
        }

        correctionText +=
            "<li><strong>" + q.toUpperCase() +
            " :</strong> " + correct[q] + "</li>";
    }

    correctionText += "</ul>";

    document.getElementById("resultat").innerHTML =
        "Votre score : " + score + "/10";

    document.getElementById("corrections").innerHTML =
        correctionText;
};
