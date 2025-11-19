import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { Mail, Phone } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline">Get In Touch</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Have questions or need help planning your next adventure? We&apos;re here for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="bg-card p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold text-primary mb-6">Send Us a Message</h2>
              <EnquiryForm />
            </div>
            <div className="space-y-8">
              <div className="bg-card p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-primary mb-4">Contact Information</h3>
                <div className="space-y-4 text-muted-foreground">
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Email</p>
                      <a href="mailto:contact@worldadventure.holidays" className="hover:text-accent">
                        contact@worldadventure.holidays
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Phone</p>
                      <a href="tel:+1234567890" className="hover:text-accent">
                        +1 (234) 567-890
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-card p-8 rounded-lg shadow-md">
                 <h3 className="text-xl font-semibold text-primary mb-4">Office Hours</h3>
                 <div className="space-y-2 text-muted-foreground">
                    <p><span className="font-semibold text-foreground">Monday - Friday:</span> 9:00 AM - 6:00 PM</p>
                    <p><span className="font-semibold text-foreground">Saturday:</span> 10:00 AM - 4:00 PM</p>
                    <p><span className="font-semibold text-foreground">Sunday:</span> Closed</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
