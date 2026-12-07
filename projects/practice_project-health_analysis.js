const btnAddPatient = document.getElementById('btnAddPatient');
const report = document.getElementById('report');
const btnSearch = document.getElementById('btnSearch');
const patients = [];

function addPatient() {
    const name = document.getElementById('name').value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const age = document.getElementById('age').value;
    const condition = document.getElementById('condition').value;

    if (name && gender && age && condition) {
        patients.push({name, gender: gender.value, age, condition});
        resetForm();
        generateReport();
    }
}

function resetForm() {
    document.getElementById('name').value = '';
    document.querySelector('input[name="gender"]:checked').checked = false;
    document.getElementById('age').value = '';
    document.getElementById('condition').value = '';   
}

function generateReport() {
    const numPatients = patients.length;
    const conditionsCount = {
        Diabetes: 0,
        Thyroid: 0,
        "High Blood Pressure": 0
    };
    const genderConditionsCount = {
        Male: {
            Diabetes: 0,
            Thyroid: 0,
            "High Blood Pressure": 0
        },
        Female: {
            Diabetes: 0,
            Thyroid: 0,
            "High Blood Pressure": 0
        }
    };

    for (const patient of patients) {
        conditionsCount[patient.condition]++;
        genderConditionsCount[patient.gender][patient.condition]++;
    }

    report.innerHTML = `<p>Number of pacients: ${numPatients}</p><br>`;
    report.innerHTML += `<h3>Conditions Breakdown</h3>`;
    for (const condition in conditionsCount) {
        report.innerHTML += `&nbsp;${condition}: ${conditionsCount[condition]}<br>`;
    }

    report.innerHTML += `<br><h4>Gender-Based Conditions:</h4>`;
    for (const gender in genderConditionsCount) {
        report.innerHTML += `<strong>${gender}:</strong><br>`;
        for (const condition in genderConditionsCount[gender]) {
            report.innerHTML += `&nbsp;${condition}: ${genderConditionsCount[gender][condition]}<br>`;
        }
    }
}

btnAddPatient.addEventListener("click", addPatient);
