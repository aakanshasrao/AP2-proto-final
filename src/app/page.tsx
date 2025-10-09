// import { Chatbot } from '@/components/chatbot/chatbot';

// import { Button } from '@/components/ui/button';

// import { Logo } from '@/components/logo';



// export default function Home() {

//   return (

//         <div className="flex flex-col min-h-screen bg-background">

//         <header className="p-4 sm:px-6 lg:px-8 flex justify-between items-center w-full">

//         <Logo />

//         <Button variant="outline">Login</Button>

//         </header>

//         <main className="flex-1 flex flex-col items-center justify-center text-center p-4">

//         <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground mb-4 max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">

//         Smarter Finance, Automated.

//         </h1>

//         <p className="max-w-2xl text-lg text-muted-foreground mb-8 animate-in fade-in slide-in-from-bottom-6 duration-500">

//         Welcome to Cymbal Finance. Set your purchase goals and let our smart agent handle the rest, ensuring you never miss a deal.

//         </p>

//         <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">

//         <Button size="lg">Get Started</Button>

//         </div>

//         </main>

//         <Chatbot />

//         </div>

//         );

// }

// page.tsx

import { Chatbot } from '@/components/chatbot/chatbot';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Importing necessary icons
import {
  Smartphone,
  Tv,
  Refrigerator,
  AirVent,
  BedDouble,
  ChevronRight,
  Star,
  Search,
  Bell,
  ShoppingCart,
  Menu,
  TicketPercent,
} from "lucide-react";

// Helper constants for content
const categoryIcons = [
  { icon: Smartphone, label: "Smart phones" },
  { icon: Tv, label: "Smart TV" },
  { icon: Refrigerator, label: "Refrigerator" },
  { icon: AirVent, label: "Air Conditioner" },
  { icon: BedDouble, label: "Mattress" },
];

const brandLogos = [
  "https://icon2.cleanpng.com/lnd/20250107/ci/7367773d5909af50cbb50bc3f22164.webp",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs2BpLryfOPE_W4zr2-grBJ5DCrv50dGAiaQ&s",
  "https://www.vhv.rs/dpng/d/147-1473726_ganpati-icon-png-flipkart-logo-transparent-png.png",
  "https://cdn.iconscout.com/icon/free/png-256/free-croma-icon-svg-download-png-10673445.png",
  "https://pnghdpro.com/wp-content/themes/pnghdpro/download/social-media-and-brands/makemytrip-logo-hd.png",
 ];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-gray-800">
      {/* --- Detailed Header Section --- */}
      <header className="border-b">
        <div className="bg-blue-900 text-white">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Logo />
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="search" placeholder="Search our services" className="bg-white rounded-full pl-10 w-96 text-black"/>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm">
                <a href="#" className="hover:underline">English</a>
                <a href="#" className="hover:underline">Sign In</a>
                <a href="#" className="hover:underline">EMI Card</a>
                <Bell className="h-5 w-5"/>
                <ShoppingCart className="h-5 w-5"/>
                <a href="#" className="hover:underline">Prime</a>
            </div>
          </div>
        </div>
        <div className="bg-white">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between text-sm font-medium">
             <div className="flex items-center gap-6">
                <Menu className="h-6 w-6"/>
                <a href="#" className="hover:text-blue-700">Loans</a>
                <a href="#" className="hover:text-blue-700">All on EMI</a>
                <a href="#" className="hover:text-blue-700">Cymbal Mall</a>
                <a href="#" className="hover:text-blue-700">Card</a>
                <a href="#" className="hover:text-blue-700">Investments</a>
                <a href="#" className="hover:text-blue-700">Insurance</a>
             </div>
             <div className="flex items-center gap-4">
                <Button variant="outline" className="border-blue-700 text-blue-700">Pay EMIs</Button>
                <Button variant="destructive">Diwali Offers ✨✨</Button>
             </div>
          </div>
        </div>
      </header>

      {/* --- Main Content Area --- */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <section className="flex flex-col md:flex-row gap-4">
              <div className="flex flex-row md:flex-col gap-2">
              {[...Array(1)].map((_, i) => <img key={i} src={`https://screenshot.googleplex.com/7ZkAXbKLXviLz73.png`} className="rounded-md border"/>)}
              </div>
              <div className="flex-1 bg-amber-50 rounded-lg p-6 flex flex-col md:flex-row items-center gap-6" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`}}>
                <div>
                  <p className="font-semibold text-gray-600">YOU CAN HAVE A LOAN OFFER AMOUNT OF UP TO</p>
                  <p className="text-4xl font-extrabold text-blue-900 my-2">3 lakhs ✨✨</p>
                  <img src="https://screenshot.googleplex.com/AGW75sQZoBFSwf8.png" alt="Insta EMI Card" className="rounded-lg shadow-lg mt-4" />
                </div>
                <div className="self-start md:self-center">
                  <h1 className="text-3xl font-bold">Insta EMI Card</h1>
                  <p className="text-sm text-gray-600 mt-1">100% digital process | Instant Approval | No Annual Fee</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="font-bold text-sm">4.7</span>
                    <div className="flex text-amber-500">
                        <Star fill="currentColor" className="h-4 w-4"/><Star fill="currentColor" className="h-4 w-4"/><Star fill="currentColor" className="h-4 w-4"/><Star fill="currentColor" className="h-4 w-4"/><Star fill="currentColor" className="h-4 w-4 opacity-50"/>
                    </div>
                    <span className="text-sm text-gray-500">681</span>
                  </div>
                </div>
              </div>
            </section>
            
            <p className="text-sm text-gray-600">The Cymbal Finserv Insta EMI Card allows you to shop for 1 million+ products on Easy EMIs. You get a pre-qualified loan of up to INR3,00,000 across 1.5 lakh+ partner stores in over 4,000+ cities. Convert purchases into Easy EMIs with a flexible repayment tenure of up to 60 months.</p>

            <section>
              <h2 className="text-xl font-bold mb-4">Shop for 1 million+ products on Easy EMIs</h2>
              <div className="flex items-center gap-4">
                <div className="grid grid-cols-3 md:grid-cols-5 gap-4 text-center flex-1">
                  {categoryIcons.map((item, index) => (
                    <div key={index} className="flex flex-col items-center p-2 bg-white rounded-lg border hover:shadow-lg transition-shadow">
                      <item.icon className="h-8 w-8 text-blue-700" />
                      <p className="mt-2 text-xs font-medium">{item.label}</p>
                    </div>
                  ))}
                </div>
                 <Button variant="outline" size="icon" className="rounded-full flex-shrink-0"><ChevronRight className="h-6 w-6"/></Button>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4">Shop across all leading brands</h2>
              <div className="flex items-center gap-4">
                 <div className="flex flex-wrap gap-4 items-center flex-1">
                  {brandLogos.map((src, index) => (
                    <div key={index} className="p-2 border rounded-md bg-white"><img src={src} alt={`Brand Logo ${index + 1}`} className="h-6"/></div>
                  ))}
                </div>
                <Button variant="outline" size="icon" className="rounded-full flex-shrink-0"><ChevronRight className="h-6 w-6"/></Button>
              </div>
            </section>
          </div>

          {/* Right Column (Sticky Form) */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg">Get a pre-qualified card loan offer amount of up to</CardTitle>
                  <CardDescription className="text-4xl font-bold text-blue-900 pt-2">3 Lakhs ✨✨</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Start your application</h3>
                      <div className="flex items-center border rounded-md focus-within:ring-2 focus-within:ring-ring">
                        <span className="px-3 text-gray-500">+91</span>
                        <Input type="tel" placeholder="Enter your 10-digit mobile" maxLength={10} className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0" />
                      </div>
                      <p className="text-xs text-gray-500 mt-2">An OTP will be sent to this number for verification</p>
                    </div>
                    <div className="bg-purple-100 border border-dashed border-purple-400 rounded-lg p-3 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2"><TicketPercent className="h-5 w-5 text-purple-600"/><span className="font-bold text-purple-800">GET1000OFF</span></div>
                      <p className="text-gray-600">Upto INR100 cashback</p>
                      <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600"/>
                    </div>
                    <div className="items-top flex space-x-2">
                        <Checkbox id="terms1" />
                        <div className="grid gap-1.5 leading-none">
                            <label htmlFor="terms1" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">By proceeding, you agree to the <a href="#" className="text-blue-700 underline">Terms & Conditions</a>.</label>
                        </div>
                    </div>
                    <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg h-12">GET IT NOW</Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </main>

      <Chatbot />
    </div>
  );
}