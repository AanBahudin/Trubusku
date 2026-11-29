import Wrapper from "./Wrapper"

const TitlePage = () => {
  return (
    <Wrapper className='w-full lg:w-full bg-background pt-20 pb-20'>
        <section className='w-[80%] mx-auto flex justify-between items-center'>
          <main>
            <h2 className='text-xl lg:text-2xl text-primary-700'>Klient Kami</h2>
            <h2 className='text-2xl lg:text-3xl xl:text-4xl font-bold text-primary-900'>Kami Hadir Menghadirkan Keindahan Alam di Setiap Ruang</h2>
          </main>
        </section>
    </Wrapper>
  )
}

export default TitlePage