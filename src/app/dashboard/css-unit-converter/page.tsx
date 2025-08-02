
"use client";

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

type ConverterType = 'px-rem' | 'px-em' | 'rem-em' | 'vw-px' | 'px-pt' | 'px-cmm';
type ViewportUnit = 'vw' | 'vh';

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

    // State for VW/VH <> PX Converter
    const [pxValueVw, setPxValueVw] = useState<number | string>(192);
    const [viewportValue, setViewportValue] = useState<number | string>(1920);
    const [activeViewportUnit, setActiveViewportUnit] = useState<ViewportUnit>('vw');

    // State for PX <> PT converter
    const [pxValuePt, setPxValuePt] = useState<number | string>(16);
    const [ptValue, setPtValue] = useState<number | string>(12);

    // State for PX <> CM/MM Converter
    const [pxValueCmm, setPxValueCmm] = useState<number | string>(37.8);
    const [cmValue, setCmValue] = useState<number | string>(1);
    const [mmValue, setMmValue] = useState<number | string>(10);

    const PX_PER_CM = 37.7952755906;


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
    
    // VW/VH <> PX Calculations
    const viewportUnitValue = useMemo(() => {
        const px = Number(pxValueVw);
        const viewport = Number(viewportValue);
        if (isNaN(px) || isNaN(viewport) || viewport === 0) {
            return '';
        }
        return ((px / viewport) * 100).toFixed(4);
    }, [pxValueVw, viewportValue]);

    const handlePxChangeVw = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPxValueVw(e.target.value === '' ? '' : Number(e.target.value));
    };
    
    const handleViewportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setViewportValue(e.target.value === '' ? '' : Number(e.target.value));
    };
    
    const handleVwVhChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const vwvh = e.target.value;
        const viewport = Number(viewportValue);
        if (vwvh === '') {
            setPxValueVw('');
            return;
        }
        if (isNaN(Number(vwvh)) || isNaN(viewport)) {
            return;
        }
        setPxValueVw((Number(vwvh) / 100) * viewport);
    };

    // PX <> PT Calculations
    const handlePxChangePt = (e: React.ChangeEvent<HTMLInputElement>) => {
        const px = e.target.value;
        setPxValuePt(px);
        if(px === '' || isNaN(Number(px))) {
            setPtValue('');
            return;
        }
        setPtValue(parseFloat((Number(px) * 0.75).toFixed(4)));
    };
    
    const handlePtChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const pt = e.target.value;
        setPtValue(pt);
        if(pt === '' || isNaN(Number(pt))) {
            setPxValuePt('');
            return;
        }
        setPxValuePt(parseFloat((Number(pt) * (4/3)).toFixed(4)));
    };

    // PX <> CM/MM Calculations
    const handlePxChangeCmm = (e: React.ChangeEvent<HTMLInputElement>) => {
        const px = e.target.value;
        setPxValueCmm(px);
         if(px === '' || isNaN(Number(px))) {
            setCmValue('');
            setMmValue('');
            return;
        }
        const cm = Number(px) / PX_PER_CM;
        setCmValue(parseFloat(cm.toFixed(4)));
        setMmValue(parseFloat((cm * 10).toFixed(4)));
    };

    const handleCmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const cm = e.target.value;
        setCmValue(cm);
        if(cm === '' || isNaN(Number(cm))) {
            setPxValueCmm('');
            setMmValue('');
            return;
        }
        setPxValueCmm(parseFloat((Number(cm) * PX_PER_CM).toFixed(4)));
        setMmValue(parseFloat((Number(cm) * 10).toFixed(4)));
    }

     const handleMmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const mm = e.target.value;
        setMmValue(mm);
        if(mm === '' || isNaN(Number(mm))) {
            setPxValueCmm('');
            setCmValue('');
            return;
        }
        const cm = Number(mm) / 10;
        setCmValue(parseFloat(cm.toFixed(4)));
        setPxValueCmm(parseFloat((cm * PX_PER_CM).toFixed(4)));
    }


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
                                <SelectItem value="vw-px">VW/VH to PX Converter</SelectItem>
                                <SelectItem value="px-pt">PX to PT Converter</SelectItem>
                                <SelectItem value="px-cmm">PX to CM/MM Converter</SelectItem>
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

                {selectedConverter === 'vw-px' && (
                    <Card className="shadow-lg animate-in fade-in-50">
                        <CardHeader>
                            <CardTitle>VW/VH to PX Converter</CardTitle>
                            <CardDescription>Convert pixels to viewport width (vw) or height (vh) units.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <Tabs value={activeViewportUnit} onValueChange={(v) => setActiveViewportUnit(v as ViewportUnit)} className="w-full">
                                <TabsList className="grid w-full grid-cols-2">
                                    <TabsTrigger value="vw">Viewport Width (vw)</TabsTrigger>
                                    <TabsTrigger value="vh">Viewport Height (vh)</TabsTrigger>
                                </TabsList>
                            </Tabs>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="px-input-vw">Pixels (px)</Label>
                                            <Input id="px-input-vw" type="number" value={pxValueVw} onChange={handlePxChangeVw} placeholder="192"/>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="viewport-size">{activeViewportUnit === 'vw' ? 'Viewport Width (px)' : 'Viewport Height (px)'}</Label>
                                            <Input id="viewport-size" type="number" value={viewportValue} onChange={handleViewportChange} placeholder="1920"/>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="vwvh-output" className="uppercase">{activeViewportUnit}</Label>
                                    <Input id="vwvh-output" type="number" value={viewportUnitValue} onChange={handleVwVhChange} className="bg-secondary/50 font-bold text-lg" placeholder="10"/>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <p className="text-sm text-muted-foreground">
                                <strong>Formula:</strong> {activeViewportUnit} = (pixels / viewport {activeViewportUnit === 'vw' ? 'width' : 'height'}) * 100
                            </p>
                        </CardFooter>
                    </Card>
                )}

                 {selectedConverter === 'px-pt' && (
                    <Card className="shadow-lg animate-in fade-in-50">
                        <CardHeader>
                            <CardTitle>PX to PT Converter</CardTitle>
                            <CardDescription>Convert pixels (px) to points (pt), commonly used for print styles.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                            <div className="space-y-2">
                                <Label htmlFor="px-input-pt">Pixels (px)</Label>
                                <Input id="px-input-pt" type="number" value={pxValuePt} onChange={handlePxChangePt} placeholder="16"/>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="pt-output">Points (pt)</Label>
                                <Input id="pt-output" type="number" value={ptValue} onChange={handlePtChange} className="bg-secondary/50 font-bold text-lg" placeholder="12"/>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <p className="text-sm text-muted-foreground">
                                <strong>Formulas:</strong> pt = px * 0.75 | px = pt * (4/3)
                            </p>
                        </CardFooter>
                    </Card>
                )}

                {selectedConverter === 'px-cmm' && (
                    <Card className="shadow-lg animate-in fade-in-50">
                        <CardHeader>
                            <CardTitle>PX to CM/MM Converter</CardTitle>
                            <CardDescription>Convert between pixels (px), centimeters (cm), and millimeters (mm).</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 gap-6 items-end">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="px-input-cmm">Pixels (px)</Label>
                                    <Input id="px-input-cmm" type="number" value={pxValueCmm} onChange={handlePxChangeCmm} placeholder="37.8"/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="cm-input">Centimeters (cm)</Label>
                                    <Input id="cm-input" type="number" value={cmValue} onChange={handleCmChange} placeholder="1"/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="mm-input">Millimeters (mm)</Label>
                                    <Input id="mm-input" type="number" value={mmValue} onChange={handleMmChange} placeholder="10"/>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <p className="text-sm text-muted-foreground">
                                <strong>Note:</strong> Conversions are based on a standard screen resolution of 96 DPI.
                            </p>
                        </CardFooter>
                    </Card>
                )}
            </div>
        </div>
    );
}
