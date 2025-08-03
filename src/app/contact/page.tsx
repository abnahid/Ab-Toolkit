
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 lg:py-32 text-center bg-secondary/50">
          <div className="container px-4 md:px-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">Get in Touch</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              We're here to help and answer any question you might have. We look forward to hearing from you.
            </p>
          </div>
        </section>

        {/* Contact Details Section */}
        <section className="py-16 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                 <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="text-center p-6">
                        <MapPin className="w-12 h-12 mx-auto text-primary mb-4" />
                        <h3 className="text-xl font-bold">Our Office</h3>
                        <p className="text-muted-foreground mt-2">123 Tech Avenue, Innovation City, 98765</p>
                    </Card>
                     <Card className="text-center p-6">
                        <Phone className="w-12 h-12 mx-auto text-primary mb-4" />
                        <h3 className="text-xl font-bold">Phone</h3>
                        <p className="text-muted-foreground mt-2">+1 (555) 123-4567</p>
                    </Card>
                     <Card className="text-center p-6">
                        <Mail className="w-12 h-12 mx-auto text-primary mb-4" />
                        <h3 className="text-xl font-bold">Email</h3>
                        <p className="text-muted-foreground mt-2">info@abtoolkit.com</p>
                    </Card>
                     <Card className="text-center p-6">
                        <Clock className="w-12 h-12 mx-auto text-primary mb-4" />
                        <h3 className="text-xl font-bold">Working Hours</h3>
                        <p className="text-muted-foreground mt-2">Mon - Fri: 9am - 5pm</p>
                    </Card>
                 </div>
            </div>
        </section>

        {/* Form and Map Section */}
        <section className="py-16 md:py-24 lg:py-32 bg-slate-50 dark:bg-slate-900/20">
          <div className="container px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Visit Us</h2>
                <p className="mt-4 text-muted-foreground">Find our location on the map below or use the form to get in touch.</p>
                <div className="mt-6 h-96 rounded-lg overflow-hidden border">
                   <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.220140228495!2d-122.4194156846813!3d37.78825197975815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c1e483d47%3A0x8f27a6f3b7941ab2!2sGolden%20Gate%20Bridge!5e0!3m2!1sen!2sus!4v1678224434532!5m2!1sen!2sus"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
              </div>
              <div>
                 <Card>
                    <CardHeader>
                        <CardTitle className="text-3xl">Send a Message</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input id="name" placeholder="Enter your name" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="Enter your email" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="message">Message</Label>
                                <Textarea id="message" placeholder="Enter your message" rows={5} />
                            </div>
                            <Button type="submit" className="w-full">
                                Send Message
                            </Button>
                        </form>
                    </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
