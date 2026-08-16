import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from 'fs';


const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');



app.get('/', (req, res) => {

    fs.readFile('./files/data.json', 'utf-8', (err, data) => {
        const parsedData = JSON.parse(data);
        res.render('index', { data: parsedData });
    });
});

app.get('/file/:path', (req, res) => {

    fs.readFile('./files/data.json', 'utf-8', (err, data) => {
        const parsedData = JSON.parse(data);
        const note = parsedData.find(
            (obj) => obj.filePath === req.params.path
        );
        res.render('show', { note: note });
    });
});

app.get('/edit/:path', (req, res) => {
    fs.readFile('./files/data.json', 'utf-8', (err, data) => {
        const parsedData = JSON.parse(data);
        const note = parsedData.find(
            (obj) => obj.filePath === req.params.path
        );
        res.render('edit', { note: note });
    });

});

app.get('/delete/:path', (req, res) => {
    fs.readFile('./files/data.json', 'utf-8', (err, data) => {
        let parsedData = JSON.parse(data);

        parsedData = parsedData.filter(
            note => note.filePath !== req.params.path
        );

        fs.writeFile('./files/data.json', JSON.stringify(parsedData, null, 2), (err) => {
            if (err) console.log(err.message);
            else res.redirect('/');
        });
    });
});

app.post('/editSubmit', (req, res) => {
    if (req.body.title.length > 0) {

        fs.readFile('./files/data.json', 'utf-8', (err, data) => {

            const parsedData = JSON.parse(data);

            for (let i = 0; i < parsedData.length; i++) {
                if (parsedData[i].filePath === req.body.filePath) {
                    parsedData[i].fileName = req.body.title;
                    parsedData[i].fileData = req.body.details;
                    parsedData[i].filePath = req.body.title.toLowerCase().replace(/\s+/g, '-');
                    break;
                };
            };


            fs.writeFile('./files/data.json', JSON.stringify(parsedData, null, 2), (err) => {
                if (err) console.log(err.message);
                else res.redirect('/');
            });
        });

    } else res.redirect('/');

});

app.post('/create', (req, res) => {
    if (req.body.title.length > 0) {

        fs.readFile('./files/data.json', 'utf-8', (err, data) => {

            const parsedData = JSON.parse(data);
            parsedData.push({
                fileName: req.body.title,
                fileData: req.body.details,
                filePath: req.body.title.toLowerCase().replace(/\s+/g, '-')
            });

            fs.writeFile('./files/data.json', JSON.stringify(parsedData, null, 2), (err) => {
                if (err) console.log(err.message);
                else res.redirect('/');
            });
        });

    } else res.redirect('/');

});

app.listen(3000, () => {
    console.log('Server runnning...');
});