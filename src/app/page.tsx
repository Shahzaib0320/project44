// src/app/page.tsx
import Image from 'next/image'

const Home = () => {
  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold mb-4">Welcome to Home Page</h1>
      <Image
        src="/product2.jpg"
        alt="Profile"
        width={300}
        height={300}
        className="mx-auto rounded-lg"
      />
    </div>
  )
}

export default Home
