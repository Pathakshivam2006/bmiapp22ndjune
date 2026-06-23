const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(express.json());
app.use(cors());

app.get("/findbmi", (req, res) => {

    let name = req.query.n;
    let phone = req.query.p;
    let weight = parseFloat(req.query.w);
    let height = parseFloat(req.query.h);

    console.log(name, phone, weight, height);

    let bmi = weight / (height ** 2);

    let msg = "";

    if (bmi < 18.5)
        msg = "Your BMI = " + bmi.toFixed(2) + " and you are underweight";

    else if (bmi < 23)
        msg = "Your BMI = " + bmi.toFixed(2) + " and you are normal";

    else if (bmi < 25)
        msg = "Your BMI = " + bmi.toFixed(2) + " and you are overweight";

    else
        msg = "Your BMI = " + bmi.toFixed(2) + " and you are obese";

    let data =
        "\nName = " + name +
        "\nPhone = " + phone +
        "\nBMI = " + msg +
        "\nDate and Time = " + new Date().toString();

    fs.appendFile("log.txt", data, err => {
        if (err)
            console.log("issue " + err);
    });

    res.send({ "msg": msg });
});

app.listen(9001, () => {
    console.log("ready to serve @ 9001");
});