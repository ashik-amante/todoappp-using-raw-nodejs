const fs = require('fs');
const path = require('path');

const input = process.argv.slice(2);
const text = input.join(" ");
const time = new Date().toISOString();
const message = `${text} + ${time} \n`;

if(!message){
    console.log('please provide text');
    console.log('lekh vai kisu');
    process.exit(1);
}
const filepath = path.join(__dirname, 'log.txt')
fs.appendFile(filepath,message, {encoding: 'utf-8'}, ()=>{
    console.log('log saved');
} )
console.log(filepath);