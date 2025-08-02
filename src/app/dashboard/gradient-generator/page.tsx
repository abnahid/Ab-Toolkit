
"use client";

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { Copy, Plus, Trash2, RefreshCw } from 'lucide-react';

type ColorStop = {
    id: number;
    color: string;
    position: number;
};

export default function GradientGeneratorPage() {
    const [direction, setDirection] = useState(90);
    const [colorStops, setColorStops] = useState<ColorStop[]>([
        { id: 1, color: '#ff8c00', position: 0 },
        { id: 2, color: '#e83e8c', position: 100 },
    ]);
    const { toast } = useToast();

    const gradientCss = useMemo(() => {
        const sortedStops = [...colorStops].sort((a, b) => a.position - b.position);
        const colorString = sortedStops.map(stop => `${stop.color} ${stop.position}%`).join(', ');
        return `linear-gradient(${direction}deg, ${colorString})`;
    }, [direction, colorStops]);
    
    const tailwindCss = useMemo(() => {
        // Tailwind arbitrary values don't allow spaces, so we replace them with underscores.
        return `bg-[${gradientCss.replace(/ /g, '_')}]`;
    }, [gradientCss]);

    const addColorStop = () => {
        const newPosition = colorStops.length > 0 ? 100 : 50;
        const newColor = `#${Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')}`;
        setColorStops([...colorStops, { id: Date.now(), color: newColor, position: newPosition }]);
    };

    const removeColorStop = (id: number) => {
        if (colorStops.length <= 2) {
            toast({
                variant: 'destructive',
                title: 'Cannot Remove Color',
                description: 'A gradient must have at least two colors.',
            });
            return;
        }
        setColorStops(colorStops.filter(stop => stop.id !== id));
    };

    const updateColorStop = (id: number, field: 'color' | 'position', value: string | number) => {
        setColorStops(colorStops.map(stop => stop.id === id ? { ...stop, [field]: value } : stop));
    };

    const handleCopy = (text: string, title: string) => {
        navigator.clipboard.writeText(text);
        toast({
            title: `${title} Copied!`,
            description: 'The value has been copied to your clipboard.',
        });
    };
    
    const randomizeGradient = () => {
        setDirection(Math.floor(Math.random() * 360));
        const newStops = colorStops.map(stop => ({
            ...stop,
            color: `#${Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')}`
        }));
        setColorStops(newStops);
    };

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-2">
                <div className="space-y-8">
                    <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle>CSS Gradient Generator</CardTitle>
                            <CardDescription>
                                Visually create and customize linear gradients, then copy the generated CSS.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="direction">Direction ({direction}°)</Label>
                                <Slider
                                    id="direction"
                                    min={0}
                                    max={360}
                                    step={1}
                                    value={[direction]}
                                    onValueChange={(value) => setDirection(value[0])}
                                />
                            </div>

                            <div className="space-y-4">
                                <Label>Color Stops</Label>
                                {colorStops.map(stop => (
                                    <div key={stop.id} className="flex items-center gap-4 p-2 border rounded-md">
                                        <Input
                                            type="color"
                                            value={stop.color}
                                            onChange={(e) => updateColorStop(stop.id, 'color', e.target.value)}
                                            className="w-12 h-10 p-1"
                                        />
                                        <div className="flex-1 space-y-1">
                                           <Input
                                                type="text"
                                                value={stop.color.toUpperCase()}
                                                onChange={(e) => updateColorStop(stop.id, 'color', e.target.value)}
                                                className="h-8 font-mono"
                                            />
                                            <Slider
                                                min={0}
                                                max={100}
                                                step={1}
                                                value={[stop.position]}
                                                onValueChange={(value) => updateColorStop(stop.id, 'position', value[0])}
                                            />
                                        </div>
                                         <Input
                                            type="number"
                                            value={stop.position}
                                            onChange={(e) => updateColorStop(stop.id, 'position', Number(e.target.value))}
                                            className="w-20 h-8"
                                            min={0} max={100}
                                        />
                                        <Button variant="ghost" size="icon" onClick={() => removeColorStop(stop.id)}>
                                            <Trash2 className="w-4 h-4 text-destructive" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between">
                            <Button variant="outline" onClick={addColorStop}>
                                <Plus className="mr-2" /> Add Color
                            </Button>
                             <Button variant="secondary" onClick={randomizeGradient}>
                                <RefreshCw className="mr-2" /> Randomize
                            </Button>
                        </CardFooter>
                    </Card>
                </div>

                <div className="space-y-4">
                     <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle>Live Preview</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <div
                                className="w-full h-64 rounded-lg border"
                                style={{ background: gradientCss }}
                            />
                        </CardContent>
                    </Card>
                    <Card className="shadow-lg">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Generated CSS</CardTitle>
                             <Button variant="ghost" size="icon" onClick={() => handleCopy(`background: ${gradientCss};`, 'CSS')}>
                                <Copy />
                            </Button>
                        </CardHeader>
                         <CardContent>
                           <pre className="bg-secondary p-4 rounded-md text-secondary-foreground overflow-x-auto text-sm">
                                <code>
                                    {`background: ${gradientCss};`}
                                </code>
                           </pre>
                        </CardContent>
                    </Card>
                     <Card className="shadow-lg">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Generated Tailwind Class</CardTitle>
                             <Button variant="ghost" size="icon" onClick={() => handleCopy(tailwindCss, 'Tailwind Class')}>
                                <Copy />
                            </Button>
                        </CardHeader>
                         <CardContent>
                           <pre className="bg-secondary p-4 rounded-md text-secondary-foreground overflow-x-auto text-sm">
                                <code>
                                    {tailwindCss}
                                </code>
                           </pre>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
