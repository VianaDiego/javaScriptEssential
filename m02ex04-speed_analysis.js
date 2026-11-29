let testText = 'The quick brown fox jumps over the lazy dog.';
let startTime, endTime;

function startTest() {
    document.getElementById('inputText').value = testText;

    let userInput = document.getElementById('userInput');
    userInput.value = '';
    userInput.readOnly = false;
    userInput.focus();

    document.getElementById('output').innerHTML = '';

    startTime = new Date().getTime();
}

function endTest() {
    endTime = new Date().getTime();

    document.getElementById('userInput').readOnly = true;

    var timeElapsed = ((endTime - startTime) / 1000).toFixed(2);
    var userTypedText = document.getElementById('userInput').value;

    var totalLen = userTypedText.trim().length;

    var typedWords = userTypedText.split(/\s+/).filter(word => word !== "").length;

    var wpm = 0;

    if (timeElapsed !== 0 && !isNaN(typedWords)) {
        wpm = Math.round((typedWords / timeElapsed) * 60);
    }

    var outputDiv = document.getElementById('output');
    outputDiv.innerHTML = `<h3>--- Typing Test Results ---</h2>
    <p>Total Length: ${totalLen}</p>
    <p>Words Type: ${typedWords}</p>
    <p>Time Elapsed: ${timeElapsed}</p>
    <p>Words Per Minute (WPM): ${wpm}</p>`;
}