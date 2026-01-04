// const add = require('./utils.js')
// const sum = add(2, 3);
// console.log(sum);

const chalk = require('chalk');
const yargs = require('yargs');
const notes = require('./notes.js');

//customize yargs version
yargs.version("1.1.0")

//CREATE ADD COMMAND
yargs.command({
    command: "add",
    describe: "Add a new note",
    builder:{
        title:{
            describe: "Note title",
            demandOption: true,
            type: "string"
        },
        body:{
            describe:"Note body",
            demandOption: true,
            type: "string"
        }
    },
    handler(argv){
        notes.addNote(argv.title, argv.body)
    }
});

//CREATE A REMOVE COMMAND
yargs.command({
    command: "remove",
    describe: "Remove a note",
    builder:{
        title:{
            describe: 'Note title',
            demandOption: true,
            type: 'string'
        }
    },
    handler(argv){
        notes.removeNote(argv.title)
    }
});


//CREATE A LIST COMMAND
yargs.command({
    command:"list",
    describe: "List the notes",
    handler(){
        notes.listNotes()
    }
})

//CREATE A READ COMMAND
yargs.command({
    command: "read",
    describe: "Read a note",
    builder:{
        title:{
            describe: 'Note title',
            demandOption: true,
            type: 'string'
        }
    },
    handler(argv){
        notes.readNote(argv.title)
    }
});


/////////////////////////////////
//ADD MISSING COMMANDS (REMOVE-ALL and EDIT!):

//CREATE A REMOVE-ALL COMMAND
yargs.command({
    command: "remove-all",
    describe: "Remove all notes",
    handler(){
        notes.removeAll()
    }
});

//CREATE AN EDIT COMMAND
yargs.command({
    command: "edit",
    describe: "Edit a note",
    builder:{
        title:{
            describe: 'Note title',
            demandOption: true,
            type: 'string'
        },
        body:{
            describe: 'New note body',
            demandOption: true,
            type: 'string'
        }
    },
    handler(argv){
        notes.editNote(argv.title, argv.body)
    }
});





yargs.parse()

//add, remove, read, list
//console.log(yargs.argv);