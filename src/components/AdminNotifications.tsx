import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Bell, Send, Upload } from 'lucide-react';

const AdminNotifications: React.FC<{ section: string }> = ({ section }) => {
  const [notification, setNotification] = useState({
    title: '',
    message: '',
    recipients: 'all'
  });

  const [uploadedNotes, setUploadedNotes] = useState([
    { id: 1, title: 'Mathematics Notes - Chapter 5', course: 'MATH201', uploadDate: '2024-01-15' },
    { id: 2, title: 'Physics Lab Manual', course: 'PHYS201', uploadDate: '2024-01-14' },
  ]);

  const handleSendNotification = () => {
    if (notification.title && notification.message) {
      alert(`Notification "${notification.title}" sent to ${notification.recipients === 'all' ? 'all students' : 'selected students'}!`);
      setNotification({ title: '', message: '', recipients: 'all' });
    }
  };

  const handleUploadNotes = () => {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.pdf,.doc,.docx,.txt';
    fileInput.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const newNote = {
          id: uploadedNotes.length + 1,
          title: file.name,
          course: 'General',
          uploadDate: new Date().toISOString().split('T')[0]
        };
        setUploadedNotes([...uploadedNotes, newNote]);
        alert(`File "${file.name}" uploaded successfully!`);
      }
    };
    fileInput.click();
  };

  if (section === 'send-notifications') {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-lime-800">Send Notifications</h1>
        
        <Card className="border-lime-200">
          <CardHeader className="bg-lime-50 border-b border-lime-200">
            <CardTitle className="text-lime-800 flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Create Notification
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div>
              <Label htmlFor="title">Notification Title</Label>
              <Input
                id="title"
                value={notification.title}
                onChange={(e) => setNotification({...notification, title: e.target.value})}
                placeholder="Enter notification title..."
                className="border-lime-300 focus:border-lime-500"
              />
            </div>
            
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={notification.message}
                onChange={(e) => setNotification({...notification, message: e.target.value})}
                placeholder="Enter your message here..."
                rows={5}
                className="border-lime-300 focus:border-lime-500"
              />
            </div>

            <div>
              <Label htmlFor="recipients">Recipients</Label>
              <select 
                id="recipients"
                value={notification.recipients}
                onChange={(e) => setNotification({...notification, recipients: e.target.value})}
                className="w-full p-2 border border-lime-300 rounded-md focus:border-lime-500"
              >
                <option value="all">All Students</option>
                <option value="cs">Computer Science Students</option>
                <option value="math">Mathematics Students</option>
                <option value="physics">Physics Students</option>
              </select>
            </div>

            <Button 
              onClick={handleSendNotification}
              className="bg-lime-600 hover:bg-lime-700 text-white flex items-center gap-2"
            >
              <Send className="h-4 w-4" />
              Send Notification
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (section === 'upload-notes') {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-lime-800">Upload Notes</h1>
          <Button 
            onClick={handleUploadNotes}
            className="bg-lime-600 hover:bg-lime-700 text-white flex items-center gap-2"
          >
            <Upload className="h-4 w-4" />
            Upload New Notes
          </Button>
        </div>
        
        <Card className="border-lime-200">
          <CardHeader className="bg-lime-50 border-b border-lime-200">
            <CardTitle className="text-lime-800 flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Uploaded Notes ({uploadedNotes.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-lime-100">
              {uploadedNotes.map((note) => (
                <div key={note.id} className="p-4 hover:bg-lime-50 transition-colors">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-gray-900">{note.title}</p>
                      <p className="text-sm text-gray-600">Course: {note.course}</p>
                      <p className="text-sm text-gray-500">Uploaded: {note.uploadDate}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="border-lime-300 text-lime-700">
                        View
                      </Button>
                      <Button size="sm" variant="outline" className="border-red-300 text-red-600">
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
};

export default AdminNotifications;