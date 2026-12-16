const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const path = require('path'); // importando o path para poder usar o caminho absoluto do diretório
const mailchimp = require('@mailchimp/mailchimp_marketing'); // estou usando uma forma desatualizada, mas funcional aparentemente

mailchimp.setConfig({ // estou usando uma forma desatualizada, mas funcional aparentemente
    apiKey: process.env.MAILCHIMP_API_KEY,
    server: process.env.MAILCHIMP_SERVER || 'us4'
});

app.use(express.static(path.join(__dirname, 'public'))); // a raiz agora é a pasta public, medida de segurança do static


app.use(bodyParser.urlencoded({ extended: true }));


app.get('/', (req, res) => {
    res.sendFile(__dirname + '/signup.html');
});

app.post('/', (req, res) => {

    let name = req.body.nome;
    let lastName = req.body.sobrenome;
    let email = req.body.email;

    const addMember = async () => {

        try {

            const data = await mailchimp.lists.addListMember('88bee6b6b1', {
                email_address: email,
                status: 'subscribed',
                merge_fields: {
                    FNAME: name,
                    LNAME: lastName
                }
            });
            console.log(data);

            res.sendFile(__dirname + '/success.html'); // redireciona para a página de sucesso

        } catch (error) {
            console.error("Erro ao adicionar membro:", error);
            res.sendFile(__dirname + '/failure.html'); // redireciona para a página de erro
        }
    };

    addMember();

    console.log(`Nome: ${name}, Sobrenome: ${lastName}, Email: ${email}`);
});

app.listen(process.env.PORT || 3000, () => {
    console.log("O servidor está rodando na porta 3000");
});