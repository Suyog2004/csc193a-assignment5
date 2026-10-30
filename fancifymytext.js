"use strict";

// The initial Hello, world! alert is replaced by the final Bigger! behavior.
function makeBigger() {
    document.getElementById("text").style.fontSize = "24pt";
}

function changeStyle() {
    const textArea = document.getElementById("text");
    const isFancy = document.getElementById("fancy").checked;

    textArea.style.fontWeight = isFancy ? "bold" : "normal";
    textArea.style.color = isFancy ? "blue" : "black";
    textArea.style.textDecoration = isFancy ? "underline" : "none";
}

function moo() {
    const textArea = document.getElementById("text");
    const sentences = textArea.value.toUpperCase().split(".");

    // Only periods end sentences; leave any unfinished final sentence alone.
    for (let index = 0; index < sentences.length - 1; index++) {
        // Insert the suffix after the last word, preserving trailing whitespace.
        sentences[index] = sentences[index].replace(/(\S)(\s*)$/, "$1-Moo$2");
    }

    textArea.value = sentences.join(".");
}
