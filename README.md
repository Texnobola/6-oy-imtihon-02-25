# Jim Bo'l 





[![product-giant-473609-diecut-whi-sm.webp](https://i.postimg.cc/3WQ5t87h/product-giant-473609-diecut-whi-sm.webp)](https://postimg.cc/SYdvspJ1)





# 6-oy-imtihon-02-25

Bu loyiha foydalanuvchiga `select` (tanlash) menyusi orqali sahifadagi barcha doiralarning (elementlarning) rangini o‘zgartirish imkonini beradi. Ushbu funksionallik JavaScript yordamida amalga oshirilgan.

## 📁 Loyihadagi asosiy fayllar

- `index.html` — Tanlov menyusi va doira elementlarini o‘z ichiga oladi.
- `style.css` — Ranglarga mos CSS sinflarni belgilaydi (`redcircle`, `yellowcircle`, `greencircle`).
- `script.js` — Tanlov o‘zgartirilganda doiralarning rangini yangilaydigan JavaScript kodi.

## 🔧 Funksionallik tavsifi

1. **Select (tanlov) menyusi** orqali foydalanuvchi `qizil`, `sariq` yoki `yashil` ranglardan birini tanlaydi.
2. Har bir `.circle` klassiga ega element avvalgi rang klasslaridan tozalanadi (`classList.remove()` yordamida).
3. Tanlangan rangga mos yangi klass (`redcircle`, `yellowcircle`, `greencircle`) har bir `.circle` elementiga qo‘shiladi (`classList.add()` yordamida).

## 💡 JavaScript funksiyasi haqida

```js
function choosing() {
    const tanla = chooseF.value;
    let rangclassliaziz = '';

    if (tanla === 'rang1') {
        rangclassliaziz = 'redcircle';
    } else if (tanla === 'rang2') {
        rangclassliaziz = 'yellowcircle';
    } else if (tanla === 'rang3') {
        rangclassliaziz = 'greencircle';
    }

    circles.forEach(circle => {
        circle.classList.remove('redcircle', 'yellowcircle', 'greencircle');
        if (rangclassliaziz) {
            circle.classList.add(rangclassliaziz);
        }
    });
}
