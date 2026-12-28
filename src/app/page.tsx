import Image from 'next/image';
import ContactForm from '@/components/form';
// import Experience from '@/components/experience';
import Quotes from '@/components/quotes';
// import Banner from '@/components/banner';

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen w-[90%] flex-col lg:w-1/2">
      {/* <Banner /> */}
      <main className="flex flex-1 flex-col gap-16 py-12 font-sans lg:py-24">
        <section className="space-y-6 font-medium">
          <h1 className="text-4xl text-left">
            Lincoln Wisely
          </h1>
          <p>
            Hi, I&#39;m Lincoln, a React/TypeScript/full-stack software engineer currently based in Saint Louis,
            Missouri. Moving to San Diego County in Q2 of 2027.
          </p>

          <p>Currently, I work at Inspira Financial; previously at Plex, HLK and Manifest.</p>

          <p>I love dogs, traveling, hiking, managing my personal server, watching tv/movies & playing video games. I sell cult merch at <a className="underline text-sky-200 hover:text-sky-300"
            href="https://www.sanrancho.com?utm_source=lw"
            target="_blank"
            rel="noopener noreferrer"
          >San Rancho</a>.</p>
        </section>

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

        <div className="w-full">
          <h2 className="font-mono font-bold text-2xl">
            Words to live by
          </h2>
          <br />
          <Quotes />
        </div>

        <section className="space-y-6" id="form">
          <h2 className="font-mono font-bold text-2xl">Contact me</h2>
          <ContactForm />
        </section>
      </main>

      <footer className="flex flex-col items-center">
        <div className="flex flex-wrap justify-center py-4">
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
          <a
            className="flex items-center p-2 hover:underline hover:underline-offset-4"
            href="https://www.discogs.com/user/lincolnwisely"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              className="m-1"
              src="/img/discogs.png"
              alt="discogs icon"
              width={22}
              height={22}
            />
            Discogs
          </a>
          <a
            className="flex items-center p-2 hover:underline hover:underline-offset-4"
            href="https://watch.plex.tv/u/lincolnwisely"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              className="m-1"
              src="/img/plex-logo.png"
              alt="plex icon"
              width={18}
              height={18}
            />
            Plex
          </a>
        </div>

        <div className="flex flex-row items-center justify-center p-4 opacity-30">
          <p>Copyright © {new Date().getFullYear()} Lincoln Wisely</p>
        </div>
      </footer>
    </div>
  );
}
