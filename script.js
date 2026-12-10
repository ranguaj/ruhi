const $ = (id) => document.getElementById(id);

$('enterBtn').addEventListener('click', () => {
  $('welcome').classList.add('hidden');
  $('site').classList.remove('hidden');
  window.scrollTo(0, 0);
});

const questions = [
  {q:'What is the best part of our friendship?',a:['The laughs and memories','Being famous','Doing homework every day'],correct:0,why:'Exactly. The little moments are the best ones. 💗'},
  {q:'What is Ruhi most likely to do?',a:['Make a normal conversation weird','Stay serious forever','Never laugh'],correct:0,why:'That is the Ruhi energy we know. 😂'},
  {q:'What should we keep collecting?',a:['Good memories','Arguments','Unread messages'],correct:0,why:'More memories, please! ✨'}
];
let qIndex = -1;
let selectedAnswer = null;
function showQuestion(){
  const q=questions[qIndex];
  $('question').textContent=q.q;
  $('answers').innerHTML='';
  $('quizFeedback').textContent='';
  selectedAnswer=null;
  q.a.forEach((answer,i)=>{
    const b=document.createElement('button');
    b.className='answer'; b.textContent=answer;
    b.addEventListener('click',()=>{
      selectedAnswer=i;
      document.querySelectorAll('.answer').forEach(x=>x.classList.remove('selected'));
      b.classList.add('selected');
    });
    $('answers').appendChild(b);
  });
  $('nextQuestion').textContent='Check answer';
}
$('nextQuestion').addEventListener('click',()=>{
  if(qIndex===-1){qIndex=0;showQuestion();return;}
  if(qIndex>=questions.length){qIndex=-1;$('question').textContent='You completed the friendship quiz! 🏆';$('answers').innerHTML='';$('quizFeedback').textContent='Friendship level: LEGENDARY.';$('nextQuestion').textContent='Play again';return;}
  if(selectedAnswer===null){$('quizFeedback').textContent='Choose an answer first 😌';return;}
  const q=questions[qIndex];
  $('quizFeedback').textContent=selectedAnswer===q.correct?q.why:'Not quite! '+q.why;
  qIndex++;
  $('nextQuestion').textContent=qIndex===questions.length?'Finish quiz':'Next question';
  if(qIndex===questions.length){$('nextQuestion').textContent='Finish quiz';}
});
const roasts=['Ruhi has 99 tabs open in her brain and somehow all of them are buffering. ☠️','Your talent for being dramatic deserves its own Netflix series. 😂','If overthinking was a sport, you would have a world cup trophy. 🏆','You are proof that chaos can be adorable.'];
$('roastBtn').addEventListener('click',()=>{$('roastText').textContent=roasts[Math.floor(Math.random()*roasts.length)];});
const secrets=['You make ordinary days better. Never forget that. 💗','I may roast you, but I am always cheering for you.','This friendship is one of my favourite plot twists. ✨','You are appreciated more than this website can explain.'];
$('secretBtn').addEventListener('click',()=>{$('secretText').textContent=secrets[Math.floor(Math.random()*secrets.length)];});
document.querySelectorAll('.gift').forEach(btn=>btn.addEventListener('click',()=>{$('popupContent').textContent=btn.dataset.message;$('giftPopup').classList.remove('hidden');}));
$('closePopup').addEventListener('click',()=>$('giftPopup').classList.add('hidden'));
$('giftPopup').addEventListener('click',e=>{if(e.target===$('giftPopup'))$('giftPopup').classList.add('hidden');});
document.querySelectorAll('audio').forEach(audio=>audio.addEventListener('play',()=>{document.querySelectorAll('audio').forEach(other=>{if(other!==audio)other.pause();});}));
