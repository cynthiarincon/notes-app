const fs = require('fs')
const chalk = require('chalk');


//ADD NOTE
const addNote = (title, body) => {
    const notes = loadNotes()
    const duplicateNotes = notes.filter((note) => note.title === title)
    //PREVIOUSLY IT WAS THIS BELOW, BUT NOW ITS AN ARROW
    // const duplicateNotes = notes.filter(function (note){
    //     return note.title === title
    // })
    const duplicateNote = notes.find((note) => note.title === title)     


    if(!duplicateNote){
        notes.push({
        title: title,
        body: body
        })
        saveNotes(notes)
        console.log(chalk.green.inverse('New note added!'))
    } else{
        console.log(chalk.red.inverse("Note title taken!"))
    }
}


//REMOVE NOTE, add 's' to note in note.title?
const removeNote = (title) => {
    const notes = loadNotes()
    const notesToKeep = notes.filter((note) => note.title !== title)

    if(notes.length > notesToKeep.length){
        console.log(chalk.green.inverse('Note removed!'))
        saveNotes(notesToKeep)
    } else{
        console.log(chalk.red.inverse('No note found!'))
    }
}

//LIST NOTE
const listNotes = () => {
    const notes = loadNotes();

    console.log(chalk.inverse('Your notes'));

    notes.forEach((note) => {
        console.log(note.title)
    })
}

//READ NOTE
const readNote = (title) => {
    const notes = loadNotes()
    const note = notes.find((note) => note.title === title)

    if(note){
        console.log(chalk.grey.inverse(note.title))
        console.log(note.body)
    } else{
        console.log(chalk.red.inverse('Note not found!'))
    }
}

//SAVE NOTE
const saveNotes = (notes) => {
    const dataJSON = JSON.stringify(notes)
    fs.writeFileSync('notes.json', dataJSON)
}

//LOAD NOTE
const loadNotes = () => {
    try{
        const dataBuffer = fs.readFileSync('notes.json');
        const dataJSON = dataBuffer.toString();
        return JSON.parse(dataJSON);
    }catch (e){
        return []
    }
}

//////////////////////////
//ADD MISSING (REMOVE-ALL and EDIT!):

//REMOVE ALL NOTES
const removeAll = () => {
    saveNotes([])
    console.log(chalk.green.inverse('All notes removed!'))
}

//EDIT NOTE
const editNote = (title, newBody) => {
    const notes = loadNotes()
    const note = notes.find((note) => note.title === title)

    if(note){
        note.body = newBody
        saveNotes(notes)
        console.log(chalk.green.inverse('Note updated!'))
    } else{
        console.log(chalk.red.inverse('Note not found!'))
    }
}

//I added remove and edit to export
module.exports = {
    addNote: addNote,
    removeNote: removeNote,
    listNotes: listNotes,
    readNote: readNote,
    removeAll: removeAll,
    editNote: editNote
}
