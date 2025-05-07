"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import Link from "next/link";

function HomePage() {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    const data = Object.fromEntries(formData.entries());

    alert("Thanks for reaching out to us");

    console.log(data);
  };
  return (
    <div className="">
      <header className="bg-amber-200 border-b-4 flex justify-center">
        <nav className="flex gap-4 align-middle items-center ">
          <Link href="/">Home</Link>
          <Link href="/">About</Link>
          <Link href="/">Contact</Link>
          <Link href="/">Service</Link>
        </nav>
        <div>
          <Button>
            <Link href="/login"> Login</Link>
          </Button>
          <Button>
            {" "}
            <Link href="/signup">Get Started</Link>
          </Button>
        </div>
      </header>
      <main>
        <section className=" flex gap-6 my-20 px-10">
          <div>
            <h1 className="text-5xl ">Welcome to Our Website</h1>
            <p>
              This is a Media <span className="text-amber-900">B2B</span>{" "}
              Website.
            </p>
            <Link href="/about">Learn more about us</Link>
          </div>
          <div>
            <Image src="/" alt="Learning" width={300} height={300} priority />
          </div>
        </section>

        {/* About */}
        <section>
          <div>
            <h2 className="text-3xl">About Us</h2>
            <p>
              We are a leading media company providing top-notch services to our
              clients.
            </p>
          </div>
          <div>
            <Image src="/" alt="Learning" width={300} height={300} priority />
          </div>
        </section>
        {/* Services */}
        <section className=" bg-amber-100">
          <div className="px-10  flex">
            <div className="flex-1 ">
              <Image src="/" alt="Learning" width={300} height={300} priority />
            </div>
            <div className=" flex-1 ">
              <h2 className="text-3xl">Our Services</h2>
              <p>
                We offer a wide range of services including advertising,
                marketing, and media production.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="">
          <div>
            <h2 className="text-3xl">Contact Us</h2>
            <p>
              If you have any questions or inquiries, feel free to reach out to
              us.
            </p>
          </div>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <Input placeholder="Full Name" />
            <Input placeholder="Email" type="email" />
            <Button type="submit"> Send Us a Mesasage</Button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default HomePage;
