import { Chatbot } from '@/components/chatbot/chatbot';

import { Button } from '@/components/ui/button';

import { Logo } from '@/components/logo';



export default function Home() {

  return (

        <div className="flex flex-col min-h-screen bg-background">

        <header className="p-4 sm:px-6 lg:px-8 flex justify-between items-center w-full">

        <Logo />

        <Button variant="outline">Login</Button>

        </header>

        <main className="flex-1 flex flex-col items-center justify-center text-center p-4">

        <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground mb-4 max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">

        Smarter Finance, Automated.

        </h1>

        <p className="max-w-2xl text-lg text-muted-foreground mb-8 animate-in fade-in slide-in-from-bottom-6 duration-500">

        Welcome to Cymbal Finance. Set your purchase goals and let our smart agent handle the rest, ensuring you never miss a deal.

        </p>

        <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">

        <Button size="lg">Get Started</Button>

        </div>

        </main>

        <Chatbot />

        </div>

        );

}