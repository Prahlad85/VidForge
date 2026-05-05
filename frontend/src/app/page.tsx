"use client";

import * as React from "react";
import { 
  Download, 
  Link as LinkIcon, 
  Globe,
  Video,
  Smartphone,
  MessageCircle,
  Scissors, 
  Music, 
  Image as ImageIcon,
  CheckCircle,
  AlertCircle,
  Loader2,
  Settings,
  Monitor
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

// Types
type Format = {
  format_id: string;
  ext: string;
  resolution: string;
  filesize?: number;
  url: string;
  acodec?: string;
  vcodec?: string;
};

type Metadata = {
  title: string;
  thumbnail: string;
  duration: number;
  platform: string;
  formats: Format[];
};

export default function Home() {
  const [url, setUrl] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [metadata, setMetadata] = React.useState<Metadata | null>(null);

  const formatDuration = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const getPlatformIcon = (platform: string) => {
    if (!platform) return <LinkIcon className="h-4 w-4" />;
    const p = platform.toLowerCase();
    if (p.includes('youtube')) return <Video className="h-4 w-4 text-red-500" />;
    if (p.includes('instagram')) return <Smartphone className="h-4 w-4 text-pink-500" />;
    if (p.includes('facebook')) return <Globe className="h-4 w-4 text-blue-500" />;
    if (p.includes('twitter') || p.includes('x')) return <MessageCircle className="h-4 w-4 text-sky-500" />;
    return <LinkIcon className="h-4 w-4" />;
  };

  const getResolutionLabel = (resolution: string) => {
    if (!resolution || resolution === 'audio only') return 'Audio Only';
    if (resolution.includes('x')) {
      const parts = resolution.split('x');
      const height = parseInt(parts[1]);
      const width = parseInt(parts[0]);
      const res = Math.min(height, width);
      return `${res}p`;
    }
    return resolution;
  };

  const formatBytes = (bytes?: number) => {
    if (!bytes) return '';
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 Byte';
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)).toString());
    return ' • ' + Math.round((bytes / Math.pow(1024, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const handleFetch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setMetadata(null);
    try {
      const res = await fetch('/api/metadata', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to fetch metadata');
      
      setMetadata(data.metadata);
      toast.success('Media found successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to fetch URL. Check if it is public.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (formatUrl: string) => {
    const a = document.createElement('a');
    a.href = formatUrl;
    a.download = 'video';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success('Download started');
  };

  return (
    <div className="flex-1 flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-12 max-w-5xl">
        <div className="text-center space-y-6 mb-12">
          <Badge variant="outline" className="px-4 py-1 rounded-full text-sm font-medium tracking-wide">
            VidForge Media Toolkit v1.0
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Universal Video <span className="text-muted-foreground">Downloader</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Download high-quality videos, extract audio, and manage your media from over 1,000+ platforms in seconds.
          </p>
        </div>

        <Card className="max-w-3xl mx-auto shadow-2xl border-muted bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <form onSubmit={handleFetch} className="relative flex items-center w-full">
              <div className="absolute left-4 text-muted-foreground">
                <LinkIcon className="h-5 w-5" />
              </div>
              <Input 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste video URL here (YouTube, Instagram, Twitter...)" 
                className="pl-12 pr-32 h-14 text-lg rounded-xl border-2 transition-all focus-visible:ring-0 focus-visible:border-primary"
              />
              <Button 
                type="submit"
                disabled={loading || !url}
                className="absolute right-1.5 h-11 px-6 rounded-lg font-semibold"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Process"}
              </Button>
            </form>
          </CardHeader>
          
          <AnimatePresence>
            {loading && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <CardContent className="pt-6 border-t border-border/50">
                  <div className="flex gap-6">
                    <Skeleton className="w-48 h-32 rounded-xl" />
                    <div className="flex-1 space-y-4 py-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                      <div className="flex gap-2 pt-4">
                        <Skeleton className="h-8 w-20 rounded-full" />
                        <Skeleton className="h-8 w-20 rounded-full" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </motion.div>
            )}

            {metadata && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <CardContent className="pt-6 border-t border-border/50">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Preview Section */}
                    <div className="w-full md:w-1/3 space-y-4">
                      <div className="relative rounded-xl overflow-hidden aspect-video bg-muted group">
                        <img 
                          src={metadata.thumbnail} 
                          alt="Thumbnail" 
                          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-medium px-2 py-1 rounded">
                          {formatDuration(metadata.duration)}
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold line-clamp-2 leading-snug">{metadata.title}</h3>
                        <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                          {getPlatformIcon(metadata.platform)}
                          <span className="capitalize">{metadata.platform || 'Unknown Source'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Download Options Section */}
                    <div className="w-full md:w-2/3">
                      <Tabs defaultValue="video" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 mb-6 bg-muted/50 p-1 rounded-lg">
                          <TabsTrigger value="video" className="rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm">Video (MP4)</TabsTrigger>
                          <TabsTrigger value="audio" className="rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm">Audio (MP3)</TabsTrigger>
                          <TabsTrigger value="gif" className="rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm">Tools</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="video" className="space-y-3 mt-0">
                          {metadata.formats
                            .filter(f => f.resolution !== 'audio only' && f.ext === 'mp4')
                            .slice(0, 5)
                            .map((format, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-muted/30 transition-colors">
                              <div className="flex flex-col">
                                <span className="font-semibold">{getResolutionLabel(format.resolution)}</span>
                                <span className="text-xs text-muted-foreground">{format.ext.toUpperCase()}{formatBytes(format.filesize)}</span>
                              </div>
                              <Button size="sm" onClick={() => handleDownload(format.url)} className="gap-2">
                                <Download className="h-4 w-4" /> Download
                              </Button>
                            </div>
                          ))}
                          {metadata.formats.filter(f => f.resolution !== 'audio only' && f.ext === 'mp4').length === 0 && (
                            <div className="text-center py-8 text-muted-foreground">No MP4 formats available</div>
                          )}
                        </TabsContent>
                        
                        <TabsContent value="audio" className="space-y-3 mt-0">
                          {metadata.formats
                            .filter(f => f.resolution === 'audio only' || f.acodec !== 'none')
                            .slice(0, 3)
                            .map((format, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-muted/30 transition-colors">
                              <div className="flex flex-col">
                                <span className="font-semibold">Audio Extract</span>
                                <span className="text-xs text-muted-foreground">{format.ext.toUpperCase()}{formatBytes(format.filesize)}</span>
                              </div>
                              <Button size="sm" variant="secondary" onClick={() => handleDownload(format.url)} className="gap-2">
                                <Music className="h-4 w-4" /> Extract
                              </Button>
                            </div>
                          ))}
                        </TabsContent>
                        
                        <TabsContent value="gif" className="mt-0">
                           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <Card className="bg-muted/30 border-dashed hover:border-primary/50 transition-colors cursor-pointer">
                                <CardContent className="flex flex-col items-center justify-center p-6 gap-2 text-center">
                                  <ImageIcon className="h-8 w-8 text-muted-foreground" />
                                  <h4 className="font-medium">HD Thumbnail</h4>
                                  <p className="text-xs text-muted-foreground">Download highest quality cover</p>
                                  <Button variant="outline" size="sm" className="mt-2 w-full" onClick={() => handleDownload(metadata.thumbnail)}>Download Image</Button>
                                </CardContent>
                              </Card>
                              <Card className="bg-muted/30 border-dashed hover:border-primary/50 transition-colors cursor-pointer">
                                <CardContent className="flex flex-col items-center justify-center p-6 gap-2 text-center">
                                  <Scissors className="h-8 w-8 text-muted-foreground" />
                                  <h4 className="font-medium">Video Trimmer</h4>
                                  <p className="text-xs text-muted-foreground">Select start & end time</p>
                                  <Button variant="outline" size="sm" className="mt-2 w-full" onClick={() => toast.info('Video trimmer opening...')}>Trim Video</Button>
                                </CardContent>
                              </Card>
                           </div>
                        </TabsContent>
                      </Tabs>
                    </div>
                  </div>
                </CardContent>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">
          <div className="space-y-3">
            <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center text-primary mb-6">
              <Download className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">Highest Quality</h3>
            <p className="text-muted-foreground leading-relaxed">
              We always fetch the maximum available resolution for any video, supporting up to 4K and 8K where available.
            </p>
          </div>
          <div className="space-y-3">
            <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center text-primary mb-6">
              <CheckCircle className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">1,000+ Platforms</h3>
            <p className="text-muted-foreground leading-relaxed">
              Powered by industry standard engines to seamlessly download from almost any public media platform on the internet.
            </p>
          </div>
          <div className="space-y-3">
            <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center text-primary mb-6">
              <Settings className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">Smart Media Toolkit</h3>
            <p className="text-muted-foreground leading-relaxed">
              Not just downloads. Convert formats, extract pure audio, grab thumbnails, and manage your media library locally.
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t mt-12 bg-muted/10">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
                  <Monitor className="h-5 w-5" />
                </div>
                <span className="font-bold text-xl tracking-tight">VidForge</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-sm">
                The ultimate SaaS toolkit to download, extract, and convert media from over a thousand platforms directly from your browser.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Video Downloader</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Audio Converter</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Thumbnail Extractor</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Copyright Policy</a></li>
              </ul>
            </div>
          </div>
          
          <Separator className="my-8" />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} VidForge SaaS. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/60 max-w-xl text-center md:text-right">
              Disclaimer: VidForge is designed for downloading public, non-copyrighted content for fair use. We do not endorse piracy. Please respect the intellectual property rights of content creators.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
