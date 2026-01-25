export const About = () => {
    return (
        <>
            <div style={{marginBottom: '40px'}}></div>
            <p className='fs16' style={{color: '#DE473C'}}>О СЕБЕ</p>
            <div style={{marginBottom: '40px'}}></div>
            <div>
                <img src={require('../assets/self.png')} alt='self' style={{width: '50%', float: 'right', marginLeft: '10px'}}/>
                <p className='fs20 fw-small'>Здравствуйте! Меня зовут Александра Пацко. Я художница и дизайнер,
                    и для меня
                    творчество – это не просто работа, это образ жизни, способ выразить себя и принести красоту
                    в мир.</p>
                <div style={{marginBottom: '35px'}}></div>
                <p className='fs20 fw-small'>Моя кисть оживляет холсты, создавая картины, которые наполняют
                    пространство
                    теплом и смыслом. Я с особым трепетом отношусь к заказам, ведь это возможность воплотить
                    чью-то мечту в
                    реальность, создать произведение, которое будет радовать долгие годы.</p>
                <div style={{marginBottom: '35px'}}></div>
                <p className='fs20 fw-small'>Я люблю экспериментировать и выходить за рамки традиционного
                    холста. Роспись
                    стен и даже автомобилей – это для меня увлекательный процесс преображения, где каждая деталь
                    имеет
                    значение.</p>
                <div style={{marginBottom: '35px'}}></div>
                <p className='fs20 fw-small'>А еще я обожаю делиться своим опытом! На моих мастер-классах я
                    стараюсь создать
                    атмосферу вдохновения и поддержки, чтобы каждый участник смог почувствовать себя художником
                    и унести с
                    собой не только готовое изделие, но и заряд позитивной энергии.</p>
                <div style={{marginBottom: '35px'}}></div>
                <p className='fs20 fw-small'>Приглашаю вас окунуться в мой творческий мир и, возможно, найти
                    что-то
                    особенное для себя!</p>

                <div style={{marginBottom: '60px'}}></div>
                <div className='d-flex justify-content-between flex-wrap'>
                    <div>
                        <p className='fs16 fw-small'>ПОЧТА</p>
                        <p className='fs18 fw-small' style={{color: '#DE473C'}}>aleksandra_patsko@gmail.com</p>
                    </div>
                    <div>
                        <p className='fs16 fw-small'>МЕСТОНАХОЖДЕНИЕ</p>
                        <p className='fs18 fw-small'>Санкт-Петербург, Россия</p>
                    </div>
                </div>
                <div style={{marginBottom: '40px'}}></div>
            </div>
        </>
    )
}