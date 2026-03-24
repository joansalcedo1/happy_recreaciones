import BounceCards from '../components/BounceCards'

export default function Hero() {
  const images = [
    "https://scontent.fclo8-1.fna.fbcdn.net/v/t39.30808-6/481254425_1118623010277020_4768719702077767165_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=2a1932&_nc_ohc=s-sm8lfKaSEQ7kNvwENK-c-&_nc_oc=AdpyvMBEat9z4rDQ6nvkuJO4KZKyEMbP6fZZSlvoNQIBJT4QbZgNBU6fI0YFnIxY7Po&_nc_zt=23&_nc_ht=scontent.fclo8-1.fna&_nc_gid=Zzu4EZ7UJ4aaapGa3_bNgw&_nc_ss=7a30f&oh=00_Afz8X-5SiTsA-DrJ2fkKVI3K4hqcOq8jnBzQtp_DIse2Bw&oe=69C625FE",
    "https://picsum.photos/500/500?grayscale",
    "https://picsum.photos/600/600?grayscale",
    "https://picsum.photos/700/700?grayscale",
  ];

  const transformStyles = [
    "rotate(3deg) translate(420px, -20px)",    // carta fondo: arriba-derecha
    "rotate(4deg) translate(80px, 150px)",     // carta medio: abajo-derecha
    "rotate(-1deg) translate(740px, 120px)",   // carta medio 2: derecha del todo
    "rotate(-1deg) translate(-80px, -120px)",   //  carta frente: izquierda, casi plana
  ];
  const cardStyles = [
    { width: '650px', height: '550px' },  // carta fondo: la más grande (doble)
    { width: '360px', height: '300px' },  // carta medio
    { width: '360px', height: '300px' },
    { width: '360px', height: '300px' }  // carta frente
  ];

  return (
    <section className="h-screen flex-cols flex mx-10">
      <div className="flex-1 flex flex-col gap-5">


        <div className="grid grid-rows-2 gap-4">
          <div>
            <img className="rounded-2xl" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuAeZWTpntIqSnhNC5ALDo_zCNw59TzMNKFg&s" alt="" />
          </div>
          <span className="text-lg">
            Somos especialistas en crear sonrisas. Con un equipo de recreadores apasionados y llenos de energía,
            nos encargamos de que cada detalle de tu celebración sea perfecto. Ya sea una fiesta infantil, una integración o una fecha especial,
            en Happy Recreación diseñamos momentos únicos, llenos de dinámicas, música y pura diversión adaptada a todas las edades.
          </span>
        </div>


        <div className="">
          <p className="font-bold mb-4">Estos son los servicios que ofrecemos:</p>
          <div className="flex flex-row gap-4">
            <div className="rounded-xl bg-gray-500 flex items-center justify-center px-5 py-15">
              Recreación infantil
            </div>
            <div className="rounded-xl bg-gray-500 flex items-center justify-center px-5 py-15">
              Recreación infantil
            </div>
            <div className="rounded-xl bg-gray-500 flex items-center justify-center px-5 py-15">
              Recreación infantil
            </div>
          </div>
        </div>


        <div className="grid grid-col">
          <span>correo de contacto:</span>
          <span>happyrecreaciones@gmail.com</span>

          <span>Numero de telefono:</span>
          <span>+57 300 000 0000</span>

        </div>
      </div>
      <div className="flex-2 ">
        <div className="bg-gray-500">
          <BounceCards
            className="custom-bounceCards"
            images={images}
            containerWidth={580}
            containerHeight={580}   // aumenta para dar espacio a la carta grande
            cardStyles={cardStyles}
            cardClassName="w-[380px] h-[280px]"   // rectangular, no cuadrada
            animationDelay={1}
            animationStagger={0.1}
            easeType="elastic.out(1, 0.5)"
            transformStyles={transformStyles}
            enableHover={false}
          />
          <div className="flex flex-row gap-3 mx-20 mt-15">
            <span className="rounded-3xl bg-gray-600 flex items-center justify-center p-10">
              Ig
            </span>

            <span className="rounded-3xl bg-gray-600 flex items-center justify-center p-10">
              fb
            </span>
            <span className="rounded-3xl bg-gray-600 flex items-center justify-center p-10">
              tk
            </span>
            <span className="w-full  justify-end flex p-4">
              <button className="rounded-2xl bg-gray-600 px-4 hover:bg-amber-400 hover:text-black hover:cursor-pointer">
                Conoce la galería
              </button>
            </span>

          </div>
        </div>
        <div className="bg-gray-500 p-10 flex flex-col ">
          <span className="font-bold text-3xl text-center">
            <div className="flex flex-col  items-center gap-2">
              <span className="font-mono text-xs tracking-widest text-black">
                SCROLL
              </span>
              <div className="h-10 w-px bg-gradient-to-b from-gray-900/50 to-transparent"></div>
            </div>
          </span>
        </div>
      </div>

    </section>
  );
}
