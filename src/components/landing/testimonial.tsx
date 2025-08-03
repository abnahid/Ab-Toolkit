
"use client"
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot } from 'lucide-react';

function Testimonial() {
  return (
    <div className="font-sans flex flex-col items-center py-16 px-4 sm:px-6 lg:px-8">
      {/* Main Heading */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center max-w-4xl leading-tight mb-6">
        Innovate with Ease, Trusted by SEO Experts
      </h1>

      {/* Subheading */}
      <p className="text-base sm:text-lg text-muted-foreground text-center max-w-3xl mb-8">
        Our platform empowers creators to build groundbreaking applications, offering robust APIs and comprehensive tools that streamline development and foster innovation.
      </p>

      {/* Testimonial Cards Container */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full max-w-6xl">
        {/* Large Left Card */}
        <Card className="bg-card/80 dark:bg-card/50 p-8 rounded-lg flex flex-col justify-between backdrop-blur-sm shadow-sm hover:shadow-lg transition-shadow">
          <div className="mb-8">
            {/* Logo Placeholder */}
            <div className="flex items-center mb-6">
               <Bot className="w-10 h-10 text-primary" />
            </div>
            <p className="text-base sm:text-lg lg:text-xl text-card-foreground leading-relaxed mb-8">
             "Using AB ToolKit has dramatically improved our SEO workflow. The intuitive AI tools and robust analytics have allowed us to innovate faster and deliver high-quality results for our clients with unprecedented efficiency. It's truly a game-changer for modern digital marketing."
            </p>
          </div>
          <div className="flex items-center">
            <Avatar className="w-12 h-12 mr-4">
              <AvatarImage src="https://placehold.co/48x48.png" alt="Shekinah Tshikulila" data-ai-hint="female portrait" />
              <AvatarFallback>ST</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-foreground">Shekinah Tshikulila</p>
              <p className="text-sm text-muted-foreground">Digital Marketing Manager</p>
            </div>
          </div>
        </Card>

        {/* Right Column for Testimonials */}
        <div className="flex flex-col gap-4">
          {/* Large Right Card */}
          <Card className="bg-card/80 dark:bg-card/50 p-8 rounded-lg flex flex-col justify-between backdrop-blur-sm shadow-sm hover:shadow-lg transition-shadow">
            <p className="text-base sm:text-lg lg:text-xl text-card-foreground leading-relaxed mb-8">
              "This toolkit is incredibly powerful and user-friendly. The keyword research tool eliminated so many headaches in our workflow, allowing us to focus on strategy rather than tedious data collection. An invaluable asset for any SEO professional."
            </p>
            <div className="flex items-center">
               <Avatar className="w-12 h-12 mr-4">
                <AvatarImage src="https://placehold.co/48x48.png" alt="Jonathan Yombo" data-ai-hint="male portrait" />
                <AvatarFallback>JY</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-foreground">Jonathan Yombo</p>
                <p className="text-sm text-muted-foreground">SEO Specialist</p>
              </div>
            </div>
          </Card>

          {/* Small Cards Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Small Card 1 */}
            <Card className="bg-card/80 dark:bg-card/50 p-6 rounded-lg flex flex-col justify-between backdrop-blur-sm shadow-sm hover:shadow-lg transition-shadow">
              <p className="text-sm sm:text-base text-card-foreground leading-relaxed mb-6">
                "The AI Blog Generator is top-notch. It has saved me countless hours and the content quality is simply stunning. Highly recommend for any content team!"
              </p>
              <div className="flex items-center">
                 <Avatar className="w-10 h-10 mr-3">
                    <AvatarImage src="https://placehold.co/40x40.png" alt="Yucel Farukşahan" data-ai-hint="male content creator" />
                    <AvatarFallback>YF</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">Yucel Farukşahan</p>
                  <p className="text-sm text-muted-foreground">Content Strategist</p>
                </div>
              </div>
            </Card>

            {/* Small Card 2 */}
            <Card className="bg-card/80 dark:bg-card/50 p-6 rounded-lg flex flex-col justify-between backdrop-blur-sm shadow-sm hover:shadow-lg transition-shadow">
              <p className="text-sm sm:text-base text-card-foreground leading-relaxed mb-6">
                "Exceptional quality and incredible attention to detail. This platform has truly elevated my client's websites. The best technical SEO resource I've come across!"
              </p>
              <div className="flex items-center">
                 <Avatar className="w-10 h-10 mr-3">
                    <AvatarImage src="https://placehold.co/40x40.png" alt="Rodrigo Aguilar" data-ai-hint="male developer" />
                    <AvatarFallback>RA</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">Rodrigo Aguilar</p>
                  <p className="text-sm text-muted-foreground">Web Developer</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonial;
