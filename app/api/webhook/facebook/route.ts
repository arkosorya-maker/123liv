import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const VERIFY_TOKEN = 'kurd24_secure_webhook_token_123';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  console.log('Webhook GET Request:', { mode, token, challenge });

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('WEBHOOK_VERIFIED');
    return new Response(challenge, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  }

  console.log('WEBHOOK_VERIFICATION_FAILED');
  return new Response('Forbidden', { status: 403 });
}

export async function POST(request: Request) {
  console.log('Webhook POST Request received');
  
  try {
    const body = await request.json();
    
    if (body.object === 'page') {
      // Iterate over each entry
      for (const entry of body.entry) {
        // Iterate over each messaging event
        for (const event of entry.changes) {
          if (event.field === 'feed' && event.value.item === 'comment' && event.value.verb === 'add') {
            const commentId = event.value.comment_id;
            const postId = event.value.post_id;
            const message = event.value.message;
            const senderId = event.value.from.id;
            
            console.log(`New comment on post ${postId}: ${message}`);
            
            // Here you would fetch the rule from your database using the postId
            // Example: const rule = await db.collection('rules').doc(postId).get();
            // if (rule.exists) {
            //   const { replyText, dmText, pageAccessToken } = rule.data();
            //   
            //   1. Send Public Reply
            //   await fetch(`https://graph.facebook.com/v19.0/${commentId}/comments`, {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({ message: replyText, access_token: pageAccessToken })
            //   });
            //
            //   2. Send Private Message
            //   await fetch(`https://graph.facebook.com/v19.0/me/messages`, {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({
            //       recipient: { comment_id: commentId },
            //       message: { text: dmText },
            //       access_token: pageAccessToken
            //     })
            //   });
            // }
          }
        }
      }
      return new Response('EVENT_RECEIVED', { status: 200 });
    } else {
      return new Response('Not Found', { status: 404 });
    }
  } catch (error) {
    console.error('Error processing webhook:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}


