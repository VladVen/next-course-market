import Link from 'next/link';

export default function AboutUs() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <div className="container space-y-12 px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-2 text-center">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl">
                About Us
              </h1>
              <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We&apos;re on a mission to help teams build, deploy, and scale
                the best web experiences.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-3xl items-start gap-4 lg:max-w-5xl lg:grid-cols-2">
            <div className="flex flex-col items-center justify-center space-y-2 text-center lg:items-start lg:space-y-4 lg:text-left">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-3xl/relaxed lg:text-4xl xl:text-5xl">
                  Our Story
                </h2>
                <p className="max-w-prose text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Founded in 2020, our company started as a small team of
                  developers with a big idea: to make the web more accessible
                  and enjoyable for everyone. Over the years, we&apos;ve grown
                  into a global platform that powers millions of websites, apps,
                  and e-commerce experiences.
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2 text-center lg:items-start lg:space-y-4 lg:text-left">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-3xl/relaxed lg:text-4xl xl:text-5xl">
                  Our Mission
                </h2>
                <p className="max-w-prose text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We believe in the power of the web to connect, inspire, and
                  transform. Our mission is to empower innovation by providing
                  the tools and technologies that enable developers to build the
                  future of the internet.
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="flex flex-col items-center justify-center space-y-2 text-center">
              <img
                src="/placeholder.svg"
                width="300"
                height="300"
                alt="Team member"
                className="mx-auto rounded-full overflow-hidden aspect-square object-cover object-center border border-primary dark:brightness-90"
              />
              <div className="space-y-1">
                <h3 className="text-xl font-semibold">Kyrylo Semenov</h3>
                <p className="text-sm text-muted-foreground">
                  Software Engineer
                </p>
              </div>
            </div>
          </div>
          <div className="grid max-w-sm gap-4 mx-auto items-start sm:max-w-4xl sm:grid-cols-2 md:gap-8 lg:max-w-5xl lg:grid-cols-3">
            <div className="flex flex-col items-start space-y-2">
              <h3 className="text-xl font-semibold">Contact Us</h3>
              <address className="text-sm not-italic">
                225 Bush St, San Francisco, CA 94104
              </address>
              <a
                href="tel:+1415552671"
                className="text-sm underline underline-offset-2 underline-thickness-1.5 text-muted-foreground "
              >
                +1 (415) 555-2671
              </a>
              <div className="flex items-center space-x-2 text-sm">
                <Link
                  href="mailto:info@example.com"
                  className="underline underline-offset-2 underline-thickness-1.5 text-muted-foreground"
                  prefetch={false}
                >
                  info@example.com
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t border-sidebar-border">
        <div className="container flex items-center justify-between h-16 px-4 md:px-6">
          <div className="text-sm text-muted-foreground">
            &copy; 2025 Company. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
