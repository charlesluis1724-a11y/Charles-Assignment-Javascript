// LINK: https://www.youtube.com/watch?v=CQmvRni563g&list=PLXAhCH9FJ8zViqdqhsSP7iyCrVDoUGb3P&index=6

const root = document.documentElement;

const fretboard = document.querySelector('.fretboard');
const numberOfFrets = 24;
const numberOfStrings = 6;

const singleFretMarkPosition = [3, 5, 7, 9, 15, 17, 19, 21];
const doubleFretMarkPosition = [12, 24];

const notesFlat = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B",];
const notesSharp = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B",];

let accidentals = 'Flats'
const guitarTuning = [4, 11, 7, 2, 9, 4]

const app = {
    init() {
        this.setupFretboard();
    },
    setupFretboard() {
        root.style.setProperty('--number-of-strings', numberOfStrings); 
        // add strings to fretboard
        for (let i = 0; i < numberOfStrings; i++) {
            let string = tools.createElement('div');
            string.classList.add('string');
            fretboard.appendChild(string);
            // console.log('string numbers:', i)
                // create frets
                for (let fret = 0; fret <= numberOfFrets; fret++) {
                    let noteFret = tools.createElement('div');
                    noteFret.classList.add('note-fret');
                    string.appendChild(noteFret);

                    let noteName = this.generateNoteNames((fret + guitarTuning[i]), accidentals);
                    // console.log('Note name', noteName)
                    noteFret.setAttribute('data-note', noteName)

                    // add single fretmarks
                    if (i === 0 && singleFretMarkPosition.indexOf(fret) !== -1) {
                        noteFret.classList.add('single-fretmarks');
                    }
                    
                    // add double fretmarks
                    if (i === 0 && doubleFretMarkPosition.indexOf(fret) !== -1) {
                        let doubleFretMark = tools.createElement('div');
                        doubleFretMark.classList.add('double-fret');
                        noteFret.appendChild(doubleFretMark);
                    }
                }
        }
    },
    generateNoteNames(noteIndex, accidentals) {
        noteIndex = noteIndex % 12;
        let noteName;
        if (accidentals === 'Flats') {
            noteName = notesFlat[noteIndex];
        } else if (accidentals === 'Sharp') {
            noteName = notesSharp[noteIndex];
        }
            return noteName;
    }
}



const tools = {
    createElement(element, content) {
        element = document.createElement(element);
        if (arguments.lenght > 1) {
            element.innerHTML = content;
        }
        return element;    
    }
}

app.init();