const http = require('http');
const path = require('path');
const fs = require('fs');

const fakeData = require('./todo.json');

const filepath = path.join(__dirname,'todo.json' )


const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname  = url.pathname;
    console.log(url);

    // get all todos
    if (req.url === '/todo' && req.method === 'GET') {
        const data = fs.readFileSync(filepath, 'utf-8');
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });
        res.end(data);
    } 
    // read a single todo
    else if (pathname === '/todo' && req.method === 'GET') {
        const title = url.searchParams.get('title');
        console.log(title);
        const data = fs.readFileSync(filepath, 'utf-8');
        const parsedData = JSON.parse(data);
        const todo = parsedData.filter((todo)=> todo.title.toLowerCase().includes(title.toLowerCase()))
        const todoStringify = JSON.stringify(todo);
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });
        res.end(todoStringify);
    } 
    // update a todo
    else if (pathname === '/update-todo' && req.method === 'PATCH') {
        const id = Number(url.searchParams.get('id'));
        console.log(id);

        let data = ''
        req.on('data', (chunk)=>{
            data = data + chunk
        })
        req.on('end', ()=>{
            if(!data){
                console.log('no data found');
                res.end('no data found');
            }
            const {title} = JSON.parse(data);

            // get all todos
            const alltodos = fs.readFileSync(filepath, 'utf-8');
            const parsedAllTodos = JSON.parse(alltodos)

            // update todo
            const todoIndex = parsedAllTodos.findIndex((todo)=> todo.id === id)
            if(todoIndex === -1){
                console.log('todo not found');
                res.end('todo not found');
                return;
            }   
            if(title !== undefined){
                parsedAllTodos[todoIndex].title = title
            }

            fs.writeFileSync(filepath, JSON.stringify(parsedAllTodos, null, 2))
            // console.log(todoIndex);
            res.end(JSON.stringify(parsedAllTodos[todoIndex]));
        })
    }
    // delete a todo
    else if (pathname === '/delete-todo' && req.method === 'DELETE') {
        const id = Number(url.searchParams.get('id'));
        console.log(id);

        // get all todos
        const allTodos = fs.readFileSync(filepath, 'utf-8');
        const parsedAllTodos = JSON.parse(allTodos)

        // delete todo
        const remainingTodos = parsedAllTodos.filter((todo)=> todo.id !== id)
        fs.writeFileSync(filepath, JSON.stringify(remainingTodos, null, 2))
        res.end(JSON.stringify(remainingTodos));
    }
    // post a todo
    else if(req.url === '/todo/create-todo' && req.method === 'POST'){
        let data = "";

        req.on('data', (chunk)=>{
            data = data + chunk
        })

        req.on('end', ()=>{
            // console.log(data);
            const todo = JSON.parse(data)

            // read all todo from file 
            const alltodos = fs.readFileSync(filepath, 'utf-8');
            // console.log(alltodos);
            
            const alltodoParded = JSON.parse(alltodos)
            alltodoParded.push(todo)
            fs.writeFileSync(filepath, JSON.stringify(alltodoParded, null, 2))
            console.log('todo added successfully');
        })
        res.end('create todo');
    } else {
        res.end('not found');
    }
})

server.listen(3000, () => {
    console.log('Server is listening ');
});