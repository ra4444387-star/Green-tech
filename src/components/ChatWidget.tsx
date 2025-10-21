import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageSquareText } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
  id: number;
  sender: 'user' | 'bot';
  text: string;
}

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'bot', text: 'Halo! Ada yang bisa saya bantu mengenai Smart Energy Monitor?' },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newUserMessage: Message = { id: messages.length + 1, sender: 'user', text: inputMessage.trim() };
      setMessages((prevMessages) => [...prevMessages, newUserMessage]);
      setInputMessage('');

      // Simulate bot response
      setTimeout(() => {
        const botResponse: Message = {
          id: messages.length + 2,
          sender: 'bot',
          text: `Anda mengatakan: "${newUserMessage.text}". Kami akan segera merespons pertanyaan Anda!`,
        };
        setMessages((prevMessages) => [...prevMessages, botResponse]);
      }, 1000);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          className="fixed bottom-6 right-6 rounded-full p-4 shadow-lg bg-electric-blue hover:bg-neon-green text-white transition-all duration-300"
          size="icon"
          aria-label="Open chat"
        >
          <MessageSquareText className="h-6 w-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[90vw] max-w-md h-[70vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-electric-blue dark:text-neon-green">Chat dengan Kami</DialogTitle>
        </DialogHeader>
        <ScrollArea className="flex-1 p-4 border rounded-md bg-gray-50 dark:bg-gray-900">
          <div className="flex flex-col space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex',
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                <div
                  className={cn(
                    'max-w-[70%] p-3 rounded-lg shadow-md',
                    msg.sender === 'user'
                      ? 'bg-electric-blue text-white rounded-br-none'
                      : 'bg-metallic-gray/30 dark:bg-gray-700 text-soft-black dark:text-white rounded-bl-none'
                  )}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
        <div className="flex gap-2 mt-4">
          <Input
            placeholder="Ketik pesan Anda..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSendMessage();
              }
            }}
            className="flex-1"
          />
          <Button onClick={handleSendMessage} className="bg-neon-green hover:bg-electric-blue text-white">
            Kirim
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ChatWidget;