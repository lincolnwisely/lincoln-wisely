import Image from 'next/image';
import ContactForm from '@/components/form';
// import Experience from '@/components/experience';
// import Quotes from '@/components/quotes';
// import Banner from '@/components/banner';

export default function Home() {
  return (
    <div>
      {/* <Banner /> */}
      <div className="font-sans grid grid-rows-[20px_1fr_20px] min-h-screen p-8 pb-20 sm:p-20">
        <main className="flex flex-col gap-[32px] row-start-2  sm:items-start">
          <div className="flex flex-col-reverse lg:flex-row justify-center font-medium">
            <div className="w-full lg:pr-8 flex-center">
              <h1 className="text-4xl text-left font-mono font-bold pb-8">
                Lincoln Wisely
              </h1>
              <p>
                Hi, I&#39;m Lincoln, a React/TypeScript/full-stack software engineer currently based in Saint Louis,
                Missouri. Moving to San Diego County in 2027.
              </p>
              <br />
              <p>
                I love dogs, traveling and everything media: managing my personal server, watching tv/movies & playing video games. I work as a Software Engineer II at Inspira Financial, and in my free time, I sell minimalist cult merchandise on my storefront, <a className="underline text-indigo-400 hover:text-indigo-500"
                  href="https://www.sanrancho.com?utm_source=lw"
                  target="_blank"
                  rel="noopener noreferrer"
                >San Rancho</a>.
              </p>

            </div>
          </div>
          <br />

          {/* <div className="w-full mx-auto">
            <h2 className="font-mono font-bold text-2xl">
              Recent work experience
            </h2>
            <br />
            <Experience />
          </div>
          <br /> */}

          {/* <div className="w-full">
            <h2 className="font-mono font-bold text-2xl">Personal projects</h2>
            <br />
            <Projects />
          </div>
          <br /> */}

          {/* <div className="w-full">
            <h2 className="font-mono font-bold text-2xl">
              Words to live by
            </h2>
            <br />
            <Quotes />
          </div>
          <br /> */}

          <div className="w-full" id="form">
            <h2 className="font-mono font-bold text-2xl">Contact me</h2>
            <br />
            <ContactForm />
          </div>
        </main>
      </div >

      <footer className="flex flex-col items-center">
        <div className="flex justify-center p-4">
          <a
            className="flex items-center m-2 hover:underline hover:underline-offset-4"
            href="https://github.com/lincolnwisely/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              className="m-1"
              src="/img/github.png"
              alt="Github icon"
              width={22}
              height={22}
            />
            Github
          </a>
          <a
            className="flex items-center p-2 hover:underline hover:underline-offset-4"
            href="https://www.linkedin.com/in/lincolnwisely/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              className="m-1"
              src="/img/linkedin.png"
              alt="LinkedIn logo"
              width={20}
              height={20}
            />
            LinkedIn
          </a>
          <a
            className="flex items-center p-2 hover:underline hover:underline-offset-4"
            href="/lincoln_wisely_resume.pdf"
            download="lincoln_wisely_resume.pdf"
          >
            <Image
              aria-hidden
              className="m-1"
              src="/img/file.png"
              alt="resume icon"
              width={15}
              height={15}
            />
            Resume
          </a>
          <a
            className="flex items-center p-2 hover:underline hover:underline-offset-4"
            href="https://www.youtube.com/@lwisely/videos"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              className="m-1"
              src="/img/youtube.png"
              alt="youtube icon"
              width={22}
              height={22}
            />
            Youtube
          </a>
        </div>

        <div className="flex flex-row items-center justify-center p-4 opacity-30">
          <p>Copyright © {new Date().getFullYear()} Lincoln Wisely</p>
        </div>
      </footer>
    </div >
  );
}
