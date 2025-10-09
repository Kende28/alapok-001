import { Controller, Get, Param, Render } from '@nestjs/common';
import { AppService } from './app.service';
import { User } from './user';

const users: User[] = [
  {
    name: 'Tamás',
    email: 'tamas@gmail.com',
    eletkor: 42,
  },
  {
    name: 'Katalin',
    email: 'katalin@gmail.com',
    eletkor: 40,
  },
  {
    name: 'Miklós',
    email: 'miklós@gmail.com',
    eletkor: 28,
  },
];

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    //return this.appService.getHello();
    return '123-asdf';
  }

  @Get('aloldal')
  getAloldal() {
    return 'Ez egy aloldal.';
  }

  @Get('html-kimenet')
  getHtml() {
    return `<!DOCTYPE html>
<html>
<head>
<title>Page Title</title>
</head>
<body>

<h1>This is a Heading</h1>
<p>This is a paragraph.</p>
<a href="/masik-html-oldal">Tovább a másik HTML oldalra...</a>

</body>
</html>`;
  }

  @Get('masik-html-oldal')
  getMasikHtmlOldal() {
    return `<!DOCTYPE html>
<html>
<head>
<title>Page Title</title>
</head>
<body>

<h1>This is a Heading</h1>
<p>This is a paragraph.</p>
<a href="/html-kimenet">Tovább a HTML kimenetre...</a>

</body>
</html>`;
  }

  @Get('veletlen')
  @Render('main')
  getVeletlen() {}

  @Get('sajatprofil/:email')
  @Render('profil')
  getSajatProfil(@Param('email') email: string) {
    const user = users.find(u => u.email === email);
    if (!user) {
      throw new Error('Felhasználó nem található')
    }
    return {
      name: user.name,
      email: user.email,
      age: user.eletkor,
    };
  }

  @Get('users')
  @Render('users')
  getUsers(){
    return {
      users: users
    }
  }



}
