import React from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import resumePdf from '@/assets/Megharaj_Dandgavhal_Resume.pdf';
import { PROFILE } from '@/data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ResumeModal: React.FC<ResumeModalProps> = ({ open, onOpenChange }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-[95vw] h-[88vh] flex flex-col p-0 overflow-hidden bg-card border-border">
        <DialogHeader className="px-6 py-4 border-b border-border flex flex-row items-center justify-between space-y-0 pr-12">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10 text-primary">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <DialogTitle className="text-base font-semibold text-foreground">
                {PROFILE.name} — Resume
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                {PROFILE.role} · {PROFILE.company}
              </DialogDescription>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href={resumePdf} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                Open Tab
              </a>
            </Button>
            <Button size="sm" asChild>
              <a href={resumePdf} download={PROFILE.resumeFileName}>
                <Download className="h-3.5 w-3.5 mr-1.5" />
                Download PDF
              </a>
            </Button>
          </div>
        </DialogHeader>

        <div className="flex-1 bg-surface overflow-hidden">
          <iframe
            src={`${resumePdf}#view=FitH`}
            title={`${PROFILE.name} Resume PDF`}
            className="w-full h-full border-0"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResumeModal;
