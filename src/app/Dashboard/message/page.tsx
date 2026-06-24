'use client';

import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ChatInterface } from '@/components/dashboard/chat-interface';
import { useAuth } from '@/lib/context/auth-context';
import { getUserConversations } from '@/lib/data/users';
import { Conversation } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function MessagesPage() {
  const { user } = useAuth();
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

  if (!user) {
    return null;
  }

  const conversations = getUserConversations(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Messages</h1>
        <p className="mt-2 text-muted-foreground">
          Chat with our support team
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardContent className="p-4">
            <h3 className="mb-4 font-semibold">Conversations</h3>
            {conversations.length === 0 ? (
              <div className="flex flex-col items-center py-8 text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-sm text-muted-foreground">
                  No conversations yet
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {conversations.map(conversation => {
                  const otherParticipant = conversation.participants.find(
                    p => p.userId !== user.id
                  );
                  const isSelected = selectedConversation?.id === conversation.id;

                  return (
                    <button
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors',
                        isSelected ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                      )}
                    >
                      <Avatar>
                        <AvatarImage src={otherParticipant?.userAvatar} />
                        <AvatarFallback>
                          {otherParticipant?.userName?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 overflow-hidden">
                        <p className="font-medium">{otherParticipant?.userName}</p>
                        <p
                          className={cn(
                            'truncate text-sm',
                            isSelected ? 'text-primary-foreground/70' : 'text-muted-foreground'
                          )}
                        >
                          {conversation.lastMessage?.content}
                        </p>
                      </div>
                      {conversation.unreadCount > 0 && (
                        <Badge variant={isSelected ? 'secondary' : 'default'}>
                          {conversation.unreadCount}
                        </Badge>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Chat Area */}
        <div className="lg:col-span-2">
          {selectedConversation ? (
            <ChatInterface conversation={selectedConversation} />
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <MessageSquare className="h-16 w-16 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold">Select a conversation</h3>
                <p className="mt-2 text-muted-foreground">
                  Choose a conversation from the list to start chatting
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}