const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

const students = [
  {
    id: 1,
    name: 'Горохівський Олександр',
    github: 'https://github.com/Belsiarius',
    avatar: '/images/alexander.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor. Praesent et diam eget libero egestas mattis sit amet vitae augue. Nam tincidunt congue enim, ut porta lorem lacinia consectetur.',
  },
  {
    id: 2,
    name: 'Євдокімова Олена',
    github: 'https://github.com/Olena-kpi',
    avatar: '/images/olena.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor. Praesent et diam eget libero egestas mattis sit amet vitae augue. Nam tincidunt congue enim, ut porta lorem lacinia consectetur.',
  },
  {
    id: 3,
    name: 'Лісова Аліна',
    github: 'https://github.com/alinlisov',
    avatar: '/images/alina.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor. Praesent et diam eget libero egestas mattis sit amet vitae augue. Nam tincidunt congue enim, ut porta lorem lacinia consectetur.',
  },
  {
    id: 4,
    name: 'Онуфрієв Богдан',
    github: 'https://github.com/Wh1sp-bot',
    avatar: '/images/bogdan.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor. Praesent et diam eget libero egestas mattis sit amet vitae augue. Nam tincidunt congue enim, ut porta lorem lacinia consectetur.',
  },
  {
    id: 5,
    name: 'Полубок Дмитро',
    github: 'https://github.com/dnqqq',
    avatar: '/images/dmitro.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor. Praesent et diam eget libero egestas mattis sit amet vitae augue. Nam tincidunt congue enim, ut porta lorem lacinia consectetur.',
  },
  {
    id: 6,
    name: 'Тищенко Олександра',
    github: 'https://github.com/Tyshchenko-Oleksandra',
    avatar: '/images/oleksandra.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor. Praesent et diam eget libero egestas mattis sit amet vitae augue. Nam tincidunt congue enim, ut porta lorem lacinia consectetur.',
  },
];

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/team', (req, res) => {
  res.render('team', { students });
});

app.get('/student/:id', (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));

  if (student) {
    res.render('student', { student, students });
  } else {
    res.status(404).send('Студента не знайдено');
  }
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});
