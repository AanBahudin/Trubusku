import { AnimatedCounters, Button, Wrapper } from '@/shared/components'
import Img from '@/assets/images/House.jpeg'
import { ArrowUpRight, Circle } from 'lucide-react'
import { Link } from 'react-router'

const stats = [
  { value: 43, label: 'Project Completed' },
  { value: 21, label: 'Trusted Customer' },
]

const ProjectsSections = () => {
  return (
    <section className='w-full'>
        <Wrapper className='w-[90%] xl:w-[80%] mx-auto flex flex-col-reverse xl:flex-row items-start justify-between gap-8 '>
            {/* image section */}
            <section className='w-full hidden xl:w-fit xl:grid grid-cols-1 md:grid-cols-2 grid-rows-2 gap-1'>
                {Array.from({length: 4}).map((_, index) => {
                    return (
                        <img className='rounded-lg w-full h-40 lg:w-full lg:h-70 xl:w-80  object-cover' src={Img} alt="project image" key={index} />
                    )
                })}
            </section>

            {/* copywriting section */}
            <section className='w-full xl:w-124.25 min-h-78.75 rounded-xl bg-card p-8 flex flex-col items-start border border-slate-200'>
                <h3 className='text-primary-500 items-center justify-center text-xs md:text-md px-6 md:px-10 py-1 bg-primary-300/30 rounded-xl flex gap-x-2'>
                    <Circle className='fill-primary-300 w-2 animate-pulse stroke-none' />
                    Projects
                </h3>
                <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold my-4 text-primary-900'>A peak of our landscape creations</h1>
                <p className='text-sm md:text-md leading-relaxed tracking-wide text-zinc-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates quae fugiat porro odit molestias eius ab dolorem illum ipsa enim, reiciendis quaerat aut quidem voluptatibus velit rem! Officia, officiis distinctio!</p>

                <main className='w-full flex my-6'>
                    {stats.map((stat) => (
                        <div key={stat.label} className='flex flex-1 flex-col items-center justify-center'>
                            <AnimatedCounters
                                end={stat.value}
                                suffix='+'
                                className='font-bold text-6xl md:text-7xl text-primary-700'
                            />
                            <p className='mt-2 text-sm text-secondary-700'>{stat.label}</p>
                        </div>
                    ))}
                </main>

                <Button className='w-full md:text-md text-sm  mt-6'>
                    <Link to='/portfolio' className='gap-x-2 flex items-center justify-center'>
                        <span>Lihat projek</span>
                        <ArrowUpRight className='w-5' strokeWidth={3} />
                    </Link>
                </Button>
            </section>
        </Wrapper>
    </section>
  )
}

export default ProjectsSections