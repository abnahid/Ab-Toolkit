
"use client";

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function CssUnitConverterPage() {
    // State for PX <> REM Converter
    const [pxValueRem, setPxValueRem] = useState<number | string>(16);
    const [baseFontSize, setBaseFontSize] = useState<number | string>(16);

    // State for PX <> EM Converter
    const [pxValueEm, setPxValueEm] = useState<number | string>(16);
    const [parentFontSize, setParentFontSize] = useState<number | string>(16);


    const remValue = useMemo(() => {
        const px = Number(pxValueRem);
        const base = Number(baseFontSize);
        if (isNaN(px) || isNaN(base) || base === 0) {
            return 0;
        }
        return px / base;
    }, [pxValueRem, baseFontSize]);

    const handlePxChangeRem = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPxValueRem(e.target.value === '' ? '' : Number(e.target.value));
    };

    const handleBaseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setBaseFontSize(e.target.value === '' ? '' : Number(e.target.value));
    };
    
    const handleRemChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rem = e.target.value === '' ? '' : Number(e.target.value);
        const base = Number(baseFontSize);
        if (typeof rem === 'string') {
             setPxValueRem('');
             return;
        }
        if (isNaN(rem) || isNaN(base)) {
            return;
        }
        setPxValueRem(rem * base);
    }
    
    const emValue = useMemo(() => {
        const px = Number(pxValueEm);
        const parent = Number(parentFontSize);
        if (isNaN(px) || isNaN(parent) || parent === 0) {
            return 0;
        }
        return px / parent;
    }, [pxValueEm, parentFontSize]);

    const handlePxChangeEm = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPxValueEm(e.target.value === '' ? '' : Number(e.target.value));
    };
    
    const handleParentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setParentFontSize(e.target.value === '' ? '' : Number(e.target.value));
    };

    const handleEmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const em = e.target.value === '' ? '' : Number(e.target.value);
        const parent = Number(parentFontSize);
        if (typeof em === 'string') {
            setPxValueEm('');
            return;
        }
        if (isNaN(em) || isNaN(parent)) {
            return;
        }
        setPxValueEm(em * parent);
    }


    return (
        <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                <Card className="shadow-lg">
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
                                    <Label htmlFor="px-input-rem">Pixels (px)</Label>
                                    <Input
                                        id="px-input-rem"
                                        type="number"
                                        value={pxValueRem}
                                        onChange={handlePxChangeRem}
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

                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>PX to EM Converter</CardTitle>
                        <CardDescription>Convert pixels (px) to EM units relative to a parent element's font size.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="px-input-em">Pixels (px)</Label>
                                    <Input
                                        id="px-input-em"
                                        type="number"
                                        value={pxValueEm}
                                        onChange={handlePxChangeEm}
                                        placeholder="16"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="parent-font-size">Parent Font Size (px)</Label>
                                    <Input
                                        id="parent-font-size"
                                        type="number"
                                        value={parentFontSize}
                                        onChange={handleParentChange}
                                        placeholder="16"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="em-output">EM</Label>
                            <Input
                                id="em-output"
                                type="number"
                                value={emValue}
                                onChange={handleEmChange}
                                className="bg-secondary/50 font-bold text-lg"
                                placeholder="1"
                            />
                        </div>
                    </CardContent>
                     <CardFooter>
                        <p className="text-sm text-muted-foreground">
                            <strong>Formula:</strong> em = pixels / parent font size
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
