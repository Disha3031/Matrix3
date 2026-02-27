'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import type { AnalysisResult } from '@/lib/types';
import { Camera, Cog, Calendar, MapPin } from 'lucide-react';
import LocationMap from './LocationMap';
import { format } from 'date-fns';

type MetadataCardProps = {
  metadata: AnalysisResult['metadata'];
};

const MetadataItem = ({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string | null }) => {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 text-sm">
      <Icon className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" />
      <div className="flex flex-col">
        <span className="font-medium text-muted-foreground">{label}</span>
        <span className="break-words">{value}</span>
      </div>
    </div>
  );
};

const MetadataCard = ({ metadata }: MetadataCardProps) => {
  const formattedDate = metadata.created_at ? format(new Date(metadata.created_at), 'PPPpp') : null;

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="text-glow-primary">Metadata Intel</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <MetadataItem icon={Camera} label="Camera / Device" value={metadata.camera} />
        <MetadataItem icon={Cog} label="Software" value={metadata.software} />
        <MetadataItem icon={Calendar} label="Creation Date" value={formattedDate} />
        {metadata.gps && (
          <div className="space-y-3">
             <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" />
                <div className="flex flex-col">
                    <span className="font-medium text-muted-foreground">GPS Location</span>
                    <span>{`Lat: ${metadata.gps.latitude.toFixed(4)}, Lng: ${metadata.gps.longitude.toFixed(4)}`}</span>
                </div>
            </div>
            <LocationMap lat={metadata.gps.latitude} lng={metadata.gps.longitude} />
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MetadataCard;
