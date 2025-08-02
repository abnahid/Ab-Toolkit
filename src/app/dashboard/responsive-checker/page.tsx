
"use client";

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Smartphone, Tablet, Monitor as MonitorIcon, LoaderCircle } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const devices = [
    { name: 'Mobile', width: 375, height: 812, icon: <Smartphone /> },
    { name: 'Tablet', width: 768, height: 1024, icon: <Tablet /> },
    { name: 'Desktop', width: 1280, height: 800, icon: <MonitorIcon /> },
    { name: 'Large Desktop', width: 1920, height: 1080, icon: <MonitorIcon /> },
];

export default function ResponsiveCheckerPage() {
    const [url, setUrl] = useState('');
    const [previewUrl, setPreviewUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [activeDevice, setActiveDevice] = useState(devices[0]);
    const { toast } = useToast();

    const handleLoadUrl = () => {
        if (!url) {
            toast({
                variant: 'destructive',
                title: 'No URL Provided',
                description: 'Please enter a URL to check.',
            });
            return;
        }

        let urlToLoad = url;
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            urlToLoad = `https://${url}`;
        }
        
        try {
            new URL(urlToLoad);
            setIsLoading(true);
            setPreviewUrl(urlToLoad);
        } catch (e) {
             toast({
                variant: 'destructive',
                title: 'Invalid URL',
                description: 'Please enter a valid URL.',
            });
        }
    };
    
    const handleIframeLoad = () => {
        setIsLoading(false);
    }
    
    const handleIframeError = () => {
        setIsLoading(false);
        toast({
            variant: 'destructive',
            title: 'Loading Error',
            description: 'Could not load the URL. The site may be blocking it (X-Frame-Options).',
        });
        setPreviewUrl('');
    }

    return (
        <div className="p-4 md:p-8 flex flex-col h-full">
            <div className="max-w-7xl mx-auto w-full">
                <Card className="shadow-lg mb-8">
                    <CardHeader>
                        <CardTitle>Responsive Website Checker</CardTitle>
                        <CardDescription>
                            Enter a URL to see how it looks on different screen sizes. Note: some websites may block being loaded in an iframe.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <div className="flex w-full max-w-lg items-center space-x-2">
                            <Input
                                id="url-input"
                                placeholder="e.g., https://example.com"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleLoadUrl();
                                }}
                            />
                             <Button onClick={handleLoadUrl}>Load Site</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
            
            <div className="flex-1 flex flex-col items-center gap-4">
                <Tabs value={activeDevice.name} onValueChange={(name) => setActiveDevice(devices.find(d => d.name === name)!)} className="w-full max-w-md">
                    <TabsList className="grid w-full grid-cols-4">
                        {devices.map(device => (
                             <TabsTrigger key={device.name} value={device.name} className="flex items-center gap-2">
                                {device.icon}
                                <span className="hidden md:inline">{device.name}</span>
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>

                <div className="flex-1 w-full bg-secondary rounded-lg p-4 transition-all duration-300 ease-in-out flex items-center justify-center">
                    {previewUrl ? (
                         <div
                            className="relative mx-auto bg-background shadow-2xl rounded-lg overflow-hidden transition-all duration-500 ease-in-out border-4 border-foreground"
                            style={{ width: activeDevice.width, height: activeDevice.height }}
                         >
                            {isLoading && (
                                <div className="absolute inset-0 bg-background/80 flex items-center justify-center z-10">
                                    <LoaderCircle className="animate-spin h-10 w-10 text-primary" />
                                </div>
                            )}
                           <iframe
                                key={previewUrl}
                                src={previewUrl}
                                title="Responsive Preview"
                                className="w-full h-full border-0"
                                style={{
                                    visibility: isLoading ? 'hidden' : 'visible'
                                }}
                                onLoad={handleIframeLoad}
                                onError={handleIframeError}
                                sandbox="allow-forms allow-modals allow-pointer-lock allow-popups allow-presentation allow-same-origin allow-scripts"
                            ></iframe>
                        </div>
                    ) : (
                         <div className="text-center text-muted-foreground">
                            <MonitorIcon className="mx-auto h-12 w-12 mb-4" />
                            <h3 className="text-xl font-semibold">Enter a URL to begin</h3>
                            <p>Your website preview will appear here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
