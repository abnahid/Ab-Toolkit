
"use client";

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type ConverterType = 'px-rem' | 'px-em' | 'rem-em';

export default function CssUnitConverterPage() {
    const [selectedConverter, setSelectedConverter] = useState<ConverterType>('px-rem');

    // State for PX <> REM Converter
    const [pxValueRem, setPxValueRem] = useState<number | string>(16);
    const [baseFontSize, setBaseFontSize] = useState<number | string>(16);

    // State for PX <> EM Converter
    const [pxValueEm, setPxValueEm] = useState<number | string>(16);
    const [parentFontSize, setParentFontSize] = useState<number | string>(16);
    
    // State for REM <> EM Converter
    const [remValueRE, setRemValueRE] = useState<number | string>(1);
    const [emValueRE, setEmValueRE] = useState<number | string>(1);
    const [baseFontSizeRE, setBaseFontSizeRE] = useState<number | string>(16);
    const [parentFontSizeRE, setParentFontSizeRE] = useState<number | string>(16);


    // PX <> REM Calculations
    const remValue = useMemo(() => {
        const px = Number(pxValueRem);
        const base = Number(baseFontSize);
        if (isNaN(px) || isNaN(base) || base === 0) {
            return '';
        }
        return (px / base).toFixed(4);
    }, [pxValueRem, baseFontSize]);

    const handlePxChangeRem = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPxValueRem(e.target.value === '' ? '' : Number(e.target.value));
    };

    const handleBaseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setBaseFontSize(e.target.value === '' ? '' : Number(e.target.value));
    };
    
    const handleRemChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rem = e.target.value;
        const base = Number(baseFontSize);
        if (rem === '') {
             setPxValueRem('');
             return;
        }
        if (isNaN(Number(rem)) || isNaN(base)) {
            return;
        }
        setPxValueRem(Number(rem) * base);
    }
    
    // PX <> EM Calculations
    const emValue = useMemo(() => {
        const px = Number(pxValueEm);
        const parent = Number(parentFontSize);
        if (isNaN(px) || isNaN(parent) || parent === 0) {
            return '';
        }
        return (px / parent).toFixed(4);
    }, [pxValueEm, parentFontSize]);

    const handlePxChangeEm = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPxValueEm(e.target.value === '' ? '' : Number(e.target.value));
    };
    
    const handleParentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setParentFontSize(e.target.value === '' ? '' : Number(e.target.value));
    };

    const handleEmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const em = e.target.value;
        const parent = Number(parentFontSize);
        if (em === '') {
            setPxValueEm('');
            return;
        }
        if (isNaN(Number(em)) || isNaN(parent)) {
            return;
        }
        setPxValueEm(Number(em) * parent);
    }
    
     // REM <> EM Calculations
    const calculatedEmValue = useMemo(() => {
        const rem = Number(remValueRE);
        const base = Number(baseFontSizeRE);
        const parent = Number(parentFontSizeRE);
        if (isNaN(rem) || isNaN(base) || isNaN(parent) || parent === 0) {
            return '';
        }
        return ((rem * base) / parent).toFixed(4);
    }, [remValueRE, baseFontSizeRE, parentFontSizeRE]);

    const calculatedRemValue = useMemo(() => {
        const em = Number(emValueRE);
        const base = Number(baseFontSizeRE);
        const parent = Number(parentFontSizeRE);
        if (isNaN(em) || isNaN(base) || isNaN(parent) || base === 0) {
            return '';
        }
        return ((em * parent) / base).toFixed(4);
    }, [emValueRE, baseFontSizeRE, parentFontSizeRE]);

    const handleRemChangeRE = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rem = e.target.value;
        setRemValueRE(rem);
        const base = Number(baseFontSizeRE);
        const parent = Number(parentFontSizeRE);
         if (rem === '' || isNaN(Number(rem)) || isNaN(base) || isNaN(parent) || parent === 0) {
            setEmValueRE('');
            return;
        }
        setEmValueRE(((Number(rem) * base) / parent).toFixed(4));
    };

    const handleEmChangeRE = (e: React.ChangeEvent<HTMLInputElement>) => {
        const em = e.target.value;
        setEmValueRE(em);
        const base = Number(baseFontSizeRE);
        const parent = Number(parentFontSizeRE);
        if (em === '' || isNaN(Number(em)) || isNaN(base) || isNaN(parent) || base === 0) {
            setRemValueRE('');
            return;
        }
        setRemValueRE(((Number(em) * parent) / base).toFixed(4));
    };


    return (
        <div className="p-4 md:p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>CSS Unit Converters</CardTitle>
                        <CardDescription>
                            Select a converter from the dropdown to get started.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Select value={selectedConverter} onValueChange={(v) => setSelectedConverter(v as ConverterType)}>
                            <SelectTrigger className="w-full md:w-[280px]">
                                <SelectValue placeholder="Select a converter" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="px-rem">PX to REM Converter</SelectItem>
                                <SelectItem value="px-em">PX to EM Converter</SelectItem>
                                <SelectItem value="rem-em">REM to EM Converter</SelectItem>
                            </SelectContent>
                        </Select>
                    </CardContent>
                </Card>

                {selectedConverter === 'px-rem' && (
                    <Card className="shadow-lg animate-in fade-in-50">
                        <CardHeader>
                            <CardTitle>PX to REM Converter</CardTitle>
                            <CardDescription>Convert pixels (px) to REM units based on a root font size.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="px-input-rem">Pixels (px)</Label>
                                        <Input id="px-input-rem" type="number" value={pxValueRem} onChange={handlePxChangeRem} placeholder="16"/>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="base-font-size">Base Font Size (px)</Label>
                                        <Input id="base-font-size" type="number" value={baseFontSize} onChange={handleBaseChange} placeholder="16"/>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="rem-output">REM</Label>
                                <Input id="rem-output" type="number" value={remValue} onChange={handleRemChange} className="bg-secondary/50 font-bold text-lg" placeholder="1"/>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <p className="text-sm text-muted-foreground">
                                <strong>Formula:</strong> rem = pixels / base font size
                            </p>
                        </CardFooter>
                    </Card>
                )}

                {selectedConverter === 'px-em' && (
                     <Card className="shadow-lg animate-in fade-in-50">
                        <CardHeader>
                            <CardTitle>PX to EM Converter</CardTitle>
                            <CardDescription>Convert pixels (px) to EM units relative to a parent element's font size.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="px-input-em">Pixels (px)</Label>
                                        <Input id="px-input-em" type="number" value={pxValueEm} onChange={handlePxChangeEm} placeholder="16"/>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="parent-font-size">Parent Font Size (px)</Label>
                                        <Input id="parent-font-size" type="number" value={parentFontSize} onChange={handleParentChange} placeholder="16"/>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="em-output">EM</Label>
                                <Input id="em-output" type="number" value={emValue} onChange={handleEmChange} className="bg-secondary/50 font-bold text-lg" placeholder="1"/>
                            </div>
                        </CardContent>
                         <CardFooter>
                            <p className="text-sm text-muted-foreground">
                                <strong>Formula:</strong> em = pixels / parent font size
                            </p>
                        </CardFooter>
                    </Card>
                )}
                
                 {selectedConverter === 'rem-em' && (
                     <Card className="shadow-lg animate-in fade-in-50">
                        <CardHeader>
                            <CardTitle>REM to EM Converter</CardTitle>
                            <CardDescription>Convert between REM and EM units using both base and parent font sizes.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                             <div className="space-y-4">
                                 <div className="space-y-2">
                                    <Label htmlFor="rem-input-re">REM</Label>
                                    <Input id="rem-input-re" type="number" value={remValueRE} onChange={handleRemChangeRE} placeholder="1"/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="em-input-re">EM</Label>
                                    <Input id="em-input-re" type="number" value={emValueRE} onChange={handleEmChangeRE} placeholder="1"/>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="base-font-size-re">Base Font Size (px)</Label>
                                    <Input id="base-font-size-re" type="number" value={baseFontSizeRE} onChange={(e) => setBaseFontSizeRE(e.target.value === '' ? '' : Number(e.target.value))} placeholder="16"/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="parent-font-size-re">Parent Font Size (px)</Label>
                                    <Input id="parent-font-size-re" type="number" value={parentFontSizeRE} onChange={(e) => setParentFontSizeRE(e.target.value === '' ? '' : Number(e.target.value))} placeholder="16"/>
                                </div>
                            </div>
                        </CardContent>
                         <CardFooter>
                            <p className="text-sm text-muted-foreground">
                                <strong>Formula:</strong> em = (rem * base font size) / parent font size
                            </p>
                        </CardFooter>
                    </Card>
                )}
            </div>
        </div>
    );
}
