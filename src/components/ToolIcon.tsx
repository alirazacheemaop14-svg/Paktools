import {
  Calendar,
  FileText,
  Image as ImageIcon,
  QrCode,
  FileCheck2,
  Activity,
  KeyRound,
  BadgeDollarSign,
  Languages,
  Volume2,
  Youtube,
  FileImage,
  Wrench,
} from "lucide-react";

interface ToolIconProps {
  toolId: string;
  className?: string;
}

export function ToolIcon({ toolId, className = "w-5 h-5" }: ToolIconProps) {
  switch (toolId) {
    case "age-calculator":
      return <Calendar className={className} />;
    case "word-counter":
      return <FileText className={className} />;
    case "image-resizer":
      return <ImageIcon className={className} />;
    case "qr-code-generator":
      return <QrCode className={className} />;
    case "resume-cv-maker":
      return <FileCheck2 className={className} />;
    case "bmi-calculator":
      return <Activity className={className} />;
    case "password-generator":
      return <KeyRound className={className} />;
    case "currency-converter":
      return <BadgeDollarSign className={className} />;
    case "urdu-to-english-translator":
      return <Languages className={className} />;
    case "text-to-speech":
      return <Volume2 className={className} />;
    case "youtube-thumbnail-downloader":
      return <Youtube className={className} />;
    case "pdf-to-jpg-converter":
      return <FileImage className={className} />;
    default:
      return <Wrench className={className} />;
  }
}
