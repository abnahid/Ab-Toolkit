
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Regex, AlertCircle } from 'lucide-react';

export default function RegexTesterPage() {
    const [regexString, setRegexString] = useState('');
    const [regexFlags, setRegexFlags] = useState('g');
    const [testString, setTestString] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [matches, setMatches] = useState<RegExpExecArray[]>([]);

    const compiledRegex = useMemo(() => {
        if (!regexString) {
            setError(null);
            return null;
        }
        try {
            const re = new RegExp(regexString, regexFlags);
            setError(null);
            return re;
        } catch (e: any) {
            setError(e.message);
            return null;
        }
    }, [regexString, regexFlags]);

    useEffect(() => {
        if (compiledRegex && testString) {
            const allMatches: RegExpExecArray[] = [];
            let match;
            // Need to reset lastIndex for global regex
            if (compiledRegex.global) {
                compiledRegex.lastIndex = 0;
            }
            while ((match = compiledRegex.exec(testString)) !== null) {
                allMatches.push(match);
                 // Prevent infinite loops with zero-width matches on global regex
                if (match.index === compiledRegex.lastIndex && compiledRegex.global) {
                    compiledRegex.lastIndex++;
                }
            }
            setMatches(allMatches);
        } else {
            setMatches([]);
        }
    }, [compiledRegex, testString]);

    const highlightedText = useMemo(() => {
        if (!compiledRegex || matches.length === 0 || error) {
            return <pre className="whitespace-pre-wrap">{testString}</pre>;
        }

        let lastIndex = 0;
        const parts: (string | JSX.Element)[] = [];
        
        matches.forEach((match, i) => {
            if (match.index > lastIndex) {
                parts.push(testString.substring(lastIndex, match.index));
            }
            parts.push(<span key={i} className="bg-primary/30 rounded">{match[0]}</span>);
            lastIndex = match.index + match[0].length;
        });

        if (lastIndex < testString.length) {
            parts.push(testString.substring(lastIndex));
        }

        return <pre className="whitespace-pre-wrap">{parts}</pre>;
    }, [testString, matches, compiledRegex, error]);

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>Regex Tester</CardTitle>
                        <CardDescription>
                            Test and debug your regular expressions in real-time.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex flex-col md:flex-row gap-4">
                           <div className="flex-grow">
                                <Label htmlFor="regex-input" className="text-lg font-semibold">Regular Expression</Label>
                                <Input
                                    id="regex-input"
                                    placeholder="e.g., [a-zA-Z]+"
                                    value={regexString}
                                    onChange={(e) => setRegexString(e.target.value)}
                                    className="font-mono text-base"
                                    style={{ borderColor: error ? 'hsl(var(--destructive))' : undefined }}
                                />
                           </div>
                            <div>
                                <Label htmlFor="flags-input" className="text-lg font-semibold">Flags</Label>
                                <Input
                                    id="flags-input"
                                    placeholder="g"
                                    value={regexFlags}
                                    onChange={(e) => setRegexFlags(e.target.value)}
                                    className="font-mono w-24 text-base"
                                />
                            </div>
                        </div>
                         {error && (
                            <Alert variant="destructive">
                                <AlertCircle className="h-4 w-4" />
                                <AlertTitle>Invalid Regular Expression</AlertTitle>
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}
                        <div className="grid gap-2">
                            <Label htmlFor="test-string" className="text-lg font-semibold">Test String</Label>
                             <div className="p-4 border rounded-md min-h-[200px] bg-secondary/30 text-secondary-foreground font-mono text-base">
                                {highlightedText}
                            </div>
                            <Textarea
                                id="test-string"
                                placeholder="Enter the text to test your regex against..."
                                value={testString}
                                onChange={(e) => setTestString(e.target.value)}
                                rows={8}
                                className="font-mono text-base mt-2"
                            />
                        </div>

                         <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Matches</h3>
                            {matches.length > 0 ? (
                                <div className="space-y-2 p-4 border rounded-md bg-secondary/20 max-h-80 overflow-y-auto">
                                    {matches.map((match, i) => (
                                        <div key={i} className="p-2 border-b">
                                            <p><strong className="text-primary">Full match {i + 1}:</strong> <code className="bg-primary/20 p-1 rounded font-mono">{match[0]}</code></p>
                                            {match.length > 1 && (
                                                <div className="mt-1 pl-4">
                                                    {match.slice(1).map((group, j) => (
                                                        <p key={j} className="text-sm">
                                                            <span className="text-muted-foreground">Group {j + 1}:</span> <code className="bg-muted p-1 rounded font-mono">{group}</code>
                                                        </p>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-md">
                                    <Regex className="mx-auto h-8 w-8 mb-2" />
                                    <p>No matches found.</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
