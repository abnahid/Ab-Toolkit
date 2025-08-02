
"use client";

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function CssUnitConverterPage() {
    const [pxValue, setPxValue] = useState<number | string>(16);
    const [baseFontSize, setBaseFontSize] = useState<number | string>(16);

    const remValue = useMemo(() => {
        const px = Number(pxValue);
        const base = Number(baseFontSize);
        if (isNaN(px) || isNaN(base) || base === 0) {
            return 0;
        }
        return px / base;
    }, [pxValue, baseFontSize]);

    const handlePxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPxValue(e.target.value === '' ? '' : Number(e.target.value));
    };

    const handleBaseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setBaseFontSize(e.target.value === '' ? '' : Number(e.target.value));
    };
    
    const handleRemChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rem = e.target.value === '' ? '' : Number(e.target.value);
        const base = Number(baseFontSize);
        if (typeof rem === 'string') {
             setPxValue('');
             return;
        }
        if (isNaN(rem) || isNaN(base)) {
            return;
        }
        setPxValue(rem * base);
    }


    return (
        <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <Card className="shadow-lg mb-8">
                    <CardHeader>
                        <CardTitle>CSS Unit Converters</CardTitle>
                        <CardDescription>
                            A collection of tools to convert between different CSS units. More converters coming soon!
                        </CardDescription>
                    </CardHeader>
                </Card>

                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>PX to REM Converter</CardTitle>
                        <CardDescription>Convert pixels (px) to REM units based on a root font size.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="px-input">Pixels (px)</Label>
                                    <Input
                                        id="px-input"
                                        type="number"
                                        value={pxValue}
                                        onChange={handlePxChange}
                                        placeholder="16"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="base-font-size">Base Font Size (px)</Label>
                                    <Input
                                        id="base-font-size"
                                        type="number"
                                        value={baseFontSize}
                                        onChange={handleBaseChange}
                                        placeholder="16"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="rem-output">REM</Label>
                            <Input
                                id="rem-output"
                                type="number"
                                value={remValue}
                                onChange={handleRemChange}
                                className="bg-secondary/50 font-bold text-lg"
                                placeholder="1"
                            />
                        </div>
                    </CardContent>
                     <CardFooter>
                        <p className="text-sm text-muted-foreground">
                            <strong>Formula:</strong> rem = pixels / base font size
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
