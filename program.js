async function __qbjs_run() {
/* global constants: */ const MAX_BTNS  =    128; const SCR_W  =    360; const SCR_H  =    640; 
/* shared variables: */ var btns = QB.initArray([0], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}); var btnCount = 0; var helpOpen = 0; var helpPage = 0; var helpLines = QB.initArray([0], ''); var helpLineCount = 0; var hintStage = 0; var appMode = 0; var modePage = 0; var statusMsg = ''; var statusIsError = 0; var soundMuted = 0; var scoreTotal = 0; var solvedCount = 0; var retryOnFail = 0; var pendingToneFreq = 0; var pendingToneDur = 0; var pendingWinChime = 0; var poolNums = QB.initArray([0], 0); var poolUsed = QB.initArray([0], 0); var poolCount = 0; var targetNum = 0; var exprStr = ''; var exprTokens = QB.initArray([0], ''); var exprTokKind = QB.initArray([0], 0); var exprTokPool = QB.initArray([0], 0); var exprLen = 0; var roundSolved = 0; var hintText = ''; var savedPool = QB.initArray([0], 0); var savedPoolCount = 0; var savedTarget = 0; var savedHint = ''; var mathlerTarget = 0; var mathlerSecret = ''; var mathlerGuesses = QB.initArray([0], ''); var mathlerMarks = QB.initArray([0], 0); var mathlerCurRow = 0; var mathlerOver = 0; var mathlerWon = 0; var savedMathSecret = ''; var savedMathTarget = 0; var cageGrid = QB.initArray([0], 0); var cageSol = QB.initArray([0], 0); var cageId = QB.initArray([0], 0); var cageClue = QB.initArray([0], ''); var cageCount = 0; var cageSelR = 0; var cageSelC = 0; var crossShaded = QB.initArray([0], 0); var crossGrid = QB.initArray([0], 0); var crossSol = QB.initArray([0], 0); var crossRowClue = QB.initArray([0], 0); var crossColClue = QB.initArray([0], 0); var crossSelR = 0; var crossSelC = 0; var nonoSize = 0; var otherGrid = QB.initArray([0], 0); var otherSol = QB.initArray([0], 0); var otherRowClue = QB.initArray([0], ''); var otherColClue = QB.initArray([0], ''); var cellLocked = QB.initArray([0], 0); var magicGrid = QB.initArray([0], 0); var magicSol = QB.initArray([0], 0); var magicPool = QB.initArray([0], 0); var magicTarget = 0; var magicSelR = 0; var magicSelC = 0; var futoGrid = QB.initArray([0], 0); var futoSol = QB.initArray([0], 0); var futoHSign = QB.initArray([0], 0); var futoVSign = QB.initArray([0], 0); var futoSelR = 0; var futoSelC = 0; var pyrGrid = QB.initArray([0], 0); var pyrSol = QB.initArray([0], 0); var pyrSelR = 0; var pyrSelC = 0; var primeTarget = 0; var primeFactors = QB.initArray([0], 0); var primeCount = 0; var primeFactorGoal = 0; var primeList = QB.initArray([0], 0); var p250Index = 0; var p250Input = ''; var p250Streak = 0; var p250ListOpen = 0; var p250ListPage = 0; var bSubMode = 0; var bProdRangeMode = 0; var bMinFac = 0; var bMaxFac = 0; var bFixedTbl = 0; var bEditField = 0; var bRootDeg = 0; var bRootMaxVal = 0; var bReplayFails = 0; var bFailCount = 0; var bFailLabel = QB.initArray([0], ''); var bFailAns = QB.initArray([0], 0); var bCurrentIsFail = 0; var bPaused = 0; var bBulletIsDud = 0; var bDudPopTimer = 0; var bPlaneX = 0; var bPlaneDir = 0; var bDropX = 0; var bBombDropped = 0; var bBombX = 0; var bBombY = 0; var bBombSpeed = 0; var bBombLabel = ''; var bBombAnswer = 0; var bInputStr = ''; var bStreakHits = 0; var bBulletActive = 0; var bBulletY = 0; var bFxTimer = 0; var bFxType = 0; var bFxX = 0; var bFxY = 0; var evalSrc = ''; var evalPos = 0; var evalErr = 0; 
/* static method variables: */ 
async function main() {
QB.start(); QB.setTypeMap({ GXPOSITION:[{ name: 'x', type: 'LONG' }, { name: 'y', type: 'LONG' }], GXDEVICEINPUT:[{ name: 'deviceId', type: 'INTEGER' }, { name: 'deviceType', type: 'INTEGER' }, { name: 'inputType', type: 'INTEGER' }, { name: 'inputId', type: 'INTEGER' }, { name: 'inputValue', type: 'INTEGER' }], FETCHRESPONSE:[{ name: 'ok', type: 'INTEGER' }, { name: 'status', type: 'INTEGER' }, { name: 'statusText', type: 'STRING' }, { name: 'text', type: 'STRING' }], UIBTN:[{ name: 'x', type: 'INTEGER' }, { name: 'y', type: 'INTEGER' }, { name: 'w', type: 'INTEGER' }, { name: 'h', type: 'INTEGER' }, { name: 'label', type: 'STRING' }, { name: 'action', type: 'STRING' }, { name: 'param', type: 'STRING' }]});
    await GX.registerGameEvents(function(e){});
    QB.sub_Screen(0);

/* implicit variables: */ 
   QB.resizeArray(btns, [{l: 1,u: MAX_BTNS}], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}, false);  /* UIBTN */ 
   btnCount = 0;  /* INTEGER */ 
   helpOpen = 0;  /* INTEGER */ 
   helpPage = 0;  /* INTEGER */ 
   QB.resizeArray(helpLines, [{l: 1,u: 60}], '', false);  /* STRING */ 
   helpLineCount = 0;  /* INTEGER */ 
   hintStage = 0;  /* INTEGER */ 
   appMode = 0;  /* INTEGER */ 
   modePage = 0;  /* INTEGER */ 
   statusMsg = '';  /* STRING */ 
   statusIsError = 0;  /* INTEGER */ 
   soundMuted = 0;  /* INTEGER */ 
   scoreTotal = 0;  /* LONG */ 
   solvedCount = 0;  /* LONG */ 
   retryOnFail = 0;  /* INTEGER */ 
   pendingToneFreq = 0;  /* INTEGER */ 
   pendingToneDur = 0;  /* INTEGER */ 
   pendingWinChime = 0;  /* INTEGER */ 
   QB.resizeArray(poolNums, [{l: 1,u: 6}], 0, false);  /* INTEGER */ 
   QB.resizeArray(poolUsed, [{l: 1,u: 6}], 0, false);  /* INTEGER */ 
   poolCount = 0;  /* INTEGER */ 
   targetNum = 0;  /* INTEGER */ 
   exprStr = '';  /* STRING */ 
   QB.resizeArray(exprTokens, [{l: 1,u: 20}], '', false);  /* STRING */ 
   QB.resizeArray(exprTokKind, [{l: 1,u: 20}], 0, false);  /* INTEGER */ 
   QB.resizeArray(exprTokPool, [{l: 1,u: 20}], 0, false);  /* INTEGER */ 
   exprLen = 0;  /* INTEGER */ 
   roundSolved = 0;  /* INTEGER */ 
   hintText = '';  /* STRING */ 
   QB.resizeArray(savedPool, [{l: 1,u: 6}], 0, false);  /* INTEGER */ 
   savedPoolCount = 0;  /* INTEGER */ 
   savedTarget = 0;  /* INTEGER */ 
   savedHint = '';  /* STRING */ 
   mathlerTarget = 0;  /* INTEGER */ 
   mathlerSecret = '';  /* STRING */ 
   QB.resizeArray(mathlerGuesses, [{l: 1,u: 6}], '', false);  /* STRING */ 
   QB.resizeArray(mathlerMarks, [{l: 1,u: 6},{l: 1,u: 6}], 0, false);  /* INTEGER */ 
   mathlerCurRow = 0;  /* INTEGER */ 
   mathlerOver = 0;  /* INTEGER */ 
   mathlerWon = 0;  /* INTEGER */ 
   savedMathSecret = '';  /* STRING */ 
   savedMathTarget = 0;  /* INTEGER */ 
   QB.resizeArray(cageGrid, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(cageSol, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(cageId, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(cageClue, [{l: 1,u: 16}], '', false);  /* STRING */ 
   cageCount = 0;  /* INTEGER */ 
   cageSelR = 0;  /* INTEGER */ cageSelC = 0;  /* INTEGER */ 
   QB.resizeArray(crossShaded, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(crossGrid, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(crossSol, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(crossRowClue, [{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(crossColClue, [{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   crossSelR = 0;  /* INTEGER */ crossSelC = 0;  /* INTEGER */ 
   nonoSize = 0;  /* INTEGER */ 
   QB.resizeArray(otherGrid, [{l: 1,u: 10},{l: 1,u: 10}], 0, false);  /* INTEGER */ 
   QB.resizeArray(otherSol, [{l: 1,u: 10},{l: 1,u: 10}], 0, false);  /* INTEGER */ 
   QB.resizeArray(otherRowClue, [{l: 1,u: 10}], '', false);  /* STRING */ 
   QB.resizeArray(otherColClue, [{l: 1,u: 10}], '', false);  /* STRING */ 
   QB.resizeArray(cellLocked, [{l: 1,u: 10},{l: 1,u: 10}], 0, false);  /* INTEGER */ 
   QB.resizeArray(magicGrid, [{l: 1,u: 3},{l: 1,u: 3}], 0, false);  /* INTEGER */ 
   QB.resizeArray(magicSol, [{l: 1,u: 3},{l: 1,u: 3}], 0, false);  /* INTEGER */ 
   QB.resizeArray(magicPool, [{l: 1,u: 9}], 0, false);  /* INTEGER */ 
   magicTarget = 0;  /* INTEGER */ 
   magicSelR = 0;  /* INTEGER */ magicSelC = 0;  /* INTEGER */ 
   QB.resizeArray(futoGrid, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(futoSol, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(futoHSign, [{l: 1,u: 4},{l: 1,u: 3}], 0, false);  /* INTEGER */ 
   QB.resizeArray(futoVSign, [{l: 1,u: 3},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   futoSelR = 0;  /* INTEGER */ futoSelC = 0;  /* INTEGER */ 
   QB.resizeArray(pyrGrid, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(pyrSol, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   pyrSelR = 0;  /* INTEGER */ pyrSelC = 0;  /* INTEGER */ 
   primeTarget = 0;  /* LONG */ 
   QB.resizeArray(primeFactors, [{l: 1,u: 12}], 0, false);  /* INTEGER */ 
   primeCount = 0;  /* INTEGER */ 
   primeFactorGoal = 0;  /* INTEGER */ 
   QB.resizeArray(primeList, [{l: 1,u: 250}], 0, false);  /* INTEGER */ 
   p250Index = 0;  /* INTEGER */ 
   p250Input = '';  /* STRING */ 
   p250Streak = 0;  /* INTEGER */ 
   p250ListOpen = 0;  /* INTEGER */ 
   p250ListPage = 0;  /* INTEGER */ 
   bSubMode = 0;  /* INTEGER */ 
   bProdRangeMode = 0;  /* INTEGER */ 
   bMinFac = 0;  /* INTEGER */ 
   bMaxFac = 0;  /* INTEGER */ 
   bFixedTbl = 0;  /* INTEGER */ 
   bEditField = 0;  /* INTEGER */ 
   bRootDeg = 0;  /* INTEGER */ 
   bRootMaxVal = 0;  /* LONG */ 
   bReplayFails = 0;  /* INTEGER */ 
   bFailCount = 0;  /* INTEGER */ 
   QB.resizeArray(bFailLabel, [{l: 1,u: 40}], '', false);  /* STRING */ 
   QB.resizeArray(bFailAns, [{l: 1,u: 40}], 0, false);  /* LONG */ 
   bCurrentIsFail = 0;  /* INTEGER */ 
   bPaused = 0;  /* INTEGER */ 
   bBulletIsDud = 0;  /* INTEGER */ 
   bDudPopTimer = 0;  /* INTEGER */ 
   bPlaneX = 0;  /* SINGLE */ 
   bPlaneDir = 0;  /* INTEGER */ 
   bDropX = 0;  /* SINGLE */ 
   bBombDropped = 0;  /* INTEGER */ 
   bBombX = 0;  /* SINGLE */ 
   bBombY = 0;  /* SINGLE */ 
   bBombSpeed = 0;  /* SINGLE */ 
   bBombLabel = '';  /* STRING */ 
   bBombAnswer = 0;  /* LONG */ 
   bInputStr = '';  /* STRING */ 
   bStreakHits = 0;  /* INTEGER */ 
   bBulletActive = 0;  /* INTEGER */ 
   bBulletY = 0;  /* SINGLE */ 
   bFxTimer = 0;  /* INTEGER */ 
   bFxType = 0;  /* INTEGER */ 
   bFxX = 0;  /* SINGLE */ 
   bFxY = 0;  /* SINGLE */ 
   evalSrc = '';  /* STRING */ 
   evalPos = 0;  /* INTEGER */ 
   evalErr = 0;  /* INTEGER */ 
   QB.sub_Randomize(false, QB.func_Timer())
   QB.sub_Screen( (QB.func__NewImage(  SCR_W,    SCR_H,    32)));
   QB.sub__Title( "Target-Number Synthesis v2.3");
   appMode = Math.round(  1 );
   modePage = Math.round(  0 );
   soundMuted = Math.round(  0 );
   retryOnFail = Math.round(  1 );
   scoreTotal = Math.round(  0 );
   solvedCount = Math.round(  0 );
   pendingToneFreq = Math.round(  0 );
   pendingToneDur = Math.round(  0 );
   pendingWinChime = Math.round(  0 );
   await sub_InitCagePuzzle();
   await sub_InitCrossSumPuzzle();
   nonoSize = Math.round(  5 );
   await sub_InitOtherPuzzle();
   await sub_InitMagicPuzzle();
   await sub_InitFutoPuzzle();
   await sub_InitPyramidPuzzle();
   await sub_InitPrimePuzzle();
   await sub_BuildFirst250Primes();
   await sub_InitPrime250Mode();
   await sub_InitBomberDefaults();
   await sub_SetupMode(  1,    0);
   await sub_MainLoop();
   QB.halt(); return;
/* implicit variables: */ 
QB.end();
} await main();

async function sub_MainLoop() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var mx = 0;  /* INTEGER */ var my = 0;  /* INTEGER */ var mb = 0;  /* INTEGER */ 
   var prevMb = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var hit = 0;  /* INTEGER */ 
   var ___v6958998 = 0; ___l7174493: do { if (QB.halted()) { return; }___v6958998++;   if (___v6958998 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub__Limit(  60);
      var ___v8816051 = 0; ___l4350479: while (QB.func__MouseInput()) { if (QB.halted()) { return; }___v8816051++;   if (___v8816051 % 100 == 0) { await QB.autoLimit(); }
         mx = Math.round( QB.func__MouseX() );
         my = Math.round( QB.func__MouseY() );
         mb = Math.round( (QB.func__MouseButton(  1)) );
         if ( mb ==   - 1 &  prevMb ==   0) {
            hit = Math.round(  0 );
            var ___v209704 = 0; ___l4874290: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v209704++;   if (___v209704 % 100 == 0) { await QB.autoLimit(); }
               if ( mx >= QB.arrayValue(btns, [ i]).value .x &  mx <= QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w) {
                  if ( my >= QB.arrayValue(btns, [ i]).value .y &  my <= QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h) {
                     if (( helpOpen ==   0 &  p250ListOpen ==   0)  | (QB.func_Left( QB.arrayValue(btns, [ i]).value .action,    5))  ==  "HELP_"  | (QB.func_Left( QB.arrayValue(btns, [ i]).value .action,    10))  ==  "P250_LIST_" ) {
                        await sub_HandleClick( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param);
                        hit = Math.round(  1 );
                        break ___l4874290;
                     }
                  }
               }
            } 
            if ( hit ==   0) {
               prevMb = Math.round(  mb );
            }
         }
         prevMb = Math.round(  mb );
      }
      if ( appMode ==   13 &  helpOpen ==   0) {
         await sub_UpdateBomberFrame();
      }
      await sub_DrawScreen();
      QB.sub__Display();
      await sub_FlushQueuedAudio();
   } while ((1));
}
async function sub_FlushQueuedAudio() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      pendingToneFreq = Math.round(  0 );
      pendingToneDur = Math.round(  0 );
      pendingWinChime = Math.round(  0 );
      return;
   }
   if ( pendingWinChime > 0) {
      ___v9874164: { var ___v8048067 =  pendingWinChime; 
         if (___v8048067 ==  3) {___v7747313: { 
         await sub_EmitTone(  523,    70);
         pendingWinChime = Math.round(  2 );
         } } else if (___v8048067 ==  2) {___v5948547: { 
         await sub_EmitTone(  659,    70);
         pendingWinChime = Math.round(  1 );
         } } else if (___v8048067 ==  1) {___v257809: { 
         await sub_EmitTone(  784,    110);
         pendingWinChime = Math.round(  0 );
       }  } } 
      return;
   }
   if ( pendingToneFreq > 0 &  pendingToneDur > 0) {
      await sub_EmitTone(  pendingToneFreq,    pendingToneDur);
      pendingToneFreq = Math.round(  0 );
      pendingToneDur = Math.round(  0 );
   }
}
async function sub_SetupMode(m/*INTEGER*/,isRetry/*INTEGER*/) {
if (QB.halted()) { return; }; m = Math.round(m); isRetry = Math.round(isRetry); 
/* implicit variables: */ 
   appMode = Math.round(  m );
   statusIsError = Math.round(  0 );
   roundSolved = Math.round(  0 );
   hintStage = Math.round(  0 );
   exprLen = Math.round(  0 );
   exprStr = "";
   ___v4807843: { var ___v7466130 =  m; 
      if (___v7466130 ==  1) {___v7757679: { 
      if ( isRetry ==   1 &  savedPoolCount ==   4) {
         await sub_RestoreSynthesisSnapshot();
         statusMsg = "RETRY 24: use all 4 numbers once.";
      } else {
         await sub_GenerateVerified24();
      }
      } } else if (___v7466130 ==  2) {___v8358245: { 
      if ( isRetry ==   1 &  savedPoolCount ==   6) {
         await sub_RestoreSynthesisSnapshot();
         statusMsg = "RETRY Countdown: hit target.";
      } else {
         await sub_GenerateVerifiedCountdown();
      }
      } } else if (___v7466130 ==  3) {___v5081326: { 
      if ( isRetry ==   1 &  savedPoolCount ==   5) {
         await sub_RestoreSynthesisSnapshot();
         statusMsg = "RETRY Krypto: use all 5 cards once.";
      } else {
         await sub_GenerateVerifiedKrypto();
      }
      } } else if (___v7466130 ==  4) {___v8712741: { 
      if ( isRetry ==   1 & (QB.func_Len(  savedMathSecret))  ==   6) {
         await sub_ResetMathlerBoard(  savedMathSecret,    savedMathTarget);
         statusMsg = "RETRY Mathler: = "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))));
      } else {
         await sub_GenerateVerifiedMathler();
      }
      } } else if (___v7466130 ==  5) {___v8291519: { 
      if ( isRetry ==   0) {
         await sub_InitCagePuzzle();
      } else {
         await sub_ClearCageInputs();
      }
      statusMsg = "Cage: 1-4 per row/col, match clues.";
      } } else if (___v7466130 ==  6) {___v2511117: { 
      if ( isRetry ==   0) {
         await sub_InitCrossSumPuzzle();
      } else {
         await sub_ClearCrossSumInputs();
      }
      statusMsg = "CrossSum: match row & col sums.";
      } } else if (___v7466130 ==  7) {___v7859525: { 
      if ( isRetry ==   0) {
         await sub_InitOtherPuzzle();
      } else {
         await sub_ClearOtherInputs();
      }
      statusMsg = "NONOGRAM: fill cells to match clues.";
      } } else if (___v7466130 ==  8) {___v7167696: { 
      if ( isRetry ==   0) {
         await sub_InitMagicPuzzle();
      } else {
         await sub_ClearMagicInputs();
      }
      statusMsg = "MagicSq: rows/cols/diags = "  + (QB.func__Trim( (QB.func_Str(  magicTarget))));
      } } else if (___v7466130 ==  9) {___v5058003: { 
      if ( isRetry ==   0) {
         await sub_InitFutoPuzzle();
      } else {
         await sub_ClearFutoInputs();
      }
      statusMsg = "Futoshiki: 1-4 row/col + < > signs.";
      } } else if (___v7466130 ==  10) {___v8317623: { 
      if ( isRetry ==   0) {
         await sub_InitPyramidPuzzle();
      } else {
         await sub_ClearPyramidInputs();
      }
      statusMsg = "Pyramid: each brick = sum below it.";
      } } else if (___v7466130 ==  11) {___v4622137: { 
      if ( isRetry ==   0) {
         await sub_InitPrimePuzzle();
      } else {
         await sub_ClearPrimeInputs();
      }
      statusMsg = "Primes: multiply primes to hit target.";
      } } else if (___v7466130 ==  12) {___v6833473: { 
      if ( isRetry ==   0) {
         await sub_InitPrime250Mode();
      } else {
         p250Input = "";
      }
      statusMsg = "250Primes: enter Prime #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + ".";
      } } else if (___v7466130 ==  13) {___v8699830: { 
      bPaused = Math.round(  0 );
      await sub_SpawnBomberSortie();
      if ( bSubMode ==   0) {
         statusMsg = "Product: type A*B to intercept bomb!";
      } else {
         statusMsg = "Root: type "  + (QB.func__Trim( (QB.func_Str(  bRootDeg))))  + "-root to intercept!";
      }
    }  } } 
}
async function sub_InitCagePuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   hintStage = Math.round(  0 );
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var t = 0;  /* INTEGER */ 
   var rowOrder = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var colOrder = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var symMap = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ 
   var dr = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var dc = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ 
   var curId = 0;  /* INTEGER */ var nr = 0;  /* INTEGER */ var nc = 0;  /* INTEGER */ var dir = 0;  /* INTEGER */ var tries = 0;  /* INTEGER */ 
   var cellsR = QB.initArray([{l: 1,u: 16}], 0);  /* INTEGER */ var cellsC = QB.initArray([{l: 1,u: 16}], 0);  /* INTEGER */ var cellCnt = 0;  /* INTEGER */ 
   var sumV = 0;  /* INTEGER */ var prodV = 0;  /* INTEGER */ var minV = 0;  /* INTEGER */ var maxV = 0;  /* INTEGER */ var opPick = 0;  /* INTEGER */ 
   var ___v2403464 = 0; ___l1974661: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v2403464++;   if (___v2403464 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(rowOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(colOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(symMap, [ i]).value = Math.round(  i );
   } 
   var ___v3775716 = 0; ___l9732169: for ( i=  4; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v3775716++;   if (___v3775716 % 100 == 0) { await QB.autoLimit(); }
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(rowOrder, [ i]).value );
      QB.arrayValue(rowOrder, [ i]).value = Math.round( QB.arrayValue(rowOrder, [ j]).value );
      QB.arrayValue(rowOrder, [ j]).value = Math.round(  t );
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(colOrder, [ i]).value );
      QB.arrayValue(colOrder, [ i]).value = Math.round( QB.arrayValue(colOrder, [ j]).value );
      QB.arrayValue(colOrder, [ j]).value = Math.round(  t );
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(symMap, [ i]).value );
      QB.arrayValue(symMap, [ i]).value = Math.round( QB.arrayValue(symMap, [ j]).value );
      QB.arrayValue(symMap, [ j]).value = Math.round(  t );
   } 
   var ___v3481948 = 0; ___l7931085: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v3481948++;   if (___v3481948 % 100 == 0) { await QB.autoLimit(); }
      var ___v2041643 = 0; ___l2153455: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v2041643++;   if (___v2041643 % 100 == 0) { await QB.autoLimit(); }
         t = Math.round( ((QB.arrayValue(rowOrder, [ r]).value  + QB.arrayValue(colOrder, [ c]).value  -  2)  %  4)  +  1 );
         QB.arrayValue(cageSol, [ r ,   c]).value = Math.round( QB.arrayValue(symMap, [ t]).value );
         QB.arrayValue(cageId, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
   QB.arrayValue(dr, [ 1]).value = Math.round(  - 1 );
   QB.arrayValue(dr, [ 2]).value = Math.round(  1 );
   QB.arrayValue(dr, [ 3]).value = Math.round(  0 );
   QB.arrayValue(dr, [ 4]).value = Math.round(  0 );
   QB.arrayValue(dc, [ 1]).value = Math.round(  0 );
   QB.arrayValue(dc, [ 2]).value = Math.round(  0 );
   QB.arrayValue(dc, [ 3]).value = Math.round(  - 1 );
   QB.arrayValue(dc, [ 4]).value = Math.round(  1 );
   curId = Math.round(  0 );
   var ___v4911422 = 0; ___l9043949: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4911422++;   if (___v4911422 % 100 == 0) { await QB.autoLimit(); }
      var ___v8232108 = 0; ___l6060833: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v8232108++;   if (___v8232108 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cageId, [ r ,   c]).value  ==   0) {
            curId = Math.round(  curId +  1 );
            QB.arrayValue(cageId, [ r ,   c]).value = Math.round(  curId );
            cellCnt = Math.round(  1 );
            QB.arrayValue(cellsR, [ 1]).value = Math.round(  r );
            QB.arrayValue(cellsC, [ 1]).value = Math.round(  c );
            var targetSize = 0;  /* INTEGER */ 
            targetSize = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
            var ___v552360 = 0; ___l9234762: for ( tries=  1; (1 > 0) ? ( tries <=  8) : ( tries >=  8);  tries+=1) { if (QB.halted()) { return; } ___v552360++;   if (___v552360 % 100 == 0) { await QB.autoLimit(); }
               if ( cellCnt >=  targetSize) {
                  break ___l9234762;
               }
               i = Math.round( (QB.func_Int( QB.func_Rnd() *  cellCnt))  +  1 );
               dir = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
               nr = Math.round( QB.arrayValue(cellsR, [ i]).value  + QB.arrayValue(dr, [ dir]).value );
               nc = Math.round( QB.arrayValue(cellsC, [ i]).value  + QB.arrayValue(dc, [ dir]).value );
               if ( nr >=  1 &  nr <=  4 &  nc >=  1 &  nc <=  4) {
                  if (QB.arrayValue(cageId, [ nr ,   nc]).value  ==   0) {
                     QB.arrayValue(cageId, [ nr ,   nc]).value = Math.round(  curId );
                     cellCnt = Math.round(  cellCnt +  1 );
                     QB.arrayValue(cellsR, [ cellCnt]).value = Math.round(  nr );
                     QB.arrayValue(cellsC, [ cellCnt]).value = Math.round(  nc );
                  }
               }
            } 
            sumV = Math.round(  0 );
            prodV = Math.round(  1 );
            minV = Math.round(  99 );
            maxV = Math.round(  0 );
            var ___v8341373 = 0; ___l2997881: for ( i=  1; (1 > 0) ? ( i <=  cellCnt) : ( i >=  cellCnt);  i+=1) { if (QB.halted()) { return; } ___v8341373++;   if (___v8341373 % 100 == 0) { await QB.autoLimit(); }
               t = Math.round( QB.arrayValue(cageSol, [QB.arrayValue(cellsR, [ i]).value  ,  QB.arrayValue(cellsC, [ i]).value]).value );
               sumV = Math.round(  sumV +  t );
               prodV = Math.round(  prodV *  t );
               if ( t < minV) {
                  minV = Math.round(  t );
               }
               if ( t > maxV) {
                  maxV = Math.round(  t );
               }
            } 
            if ( cellCnt ==   1) {
               QB.arrayValue(cageClue, [ curId]).value = (QB.func__Trim( (QB.func_Str(  sumV))));
            } else if ( cellCnt ==   2) {
               opPick = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
               if ( opPick ==   3 & ( maxV -  minV)  ==   0) {
                  opPick = Math.round(  1 );
               }
               ___v5603127: { var ___v8645737 =  opPick; 
                  if (___v8645737 ==  1) {___v494508: { 
                  QB.arrayValue(cageClue, [ curId]).value = "+"  + (QB.func__Trim( (QB.func_Str(  sumV))));
                  } } else if (___v8645737 ==  2) {___v404716: { 
                  QB.arrayValue(cageClue, [ curId]).value = "*"  + (QB.func__Trim( (QB.func_Str(  prodV))));
                  } } else { ___v1296039: { 
                  QB.arrayValue(cageClue, [ curId]).value = "-"  + (QB.func__Trim( (QB.func_Str(  maxV -  minV))));
                }  } } 
            } else {
               if ( prodV <=  64 & (QB.func_Rnd() < 0.45) ) {
                  QB.arrayValue(cageClue, [ curId]).value = "*"  + (QB.func__Trim( (QB.func_Str(  prodV))));
               } else {
                  QB.arrayValue(cageClue, [ curId]).value = "+"  + (QB.func__Trim( (QB.func_Str(  sumV))));
               }
            }
         }
      } 
   } 
   cageCount = Math.round(  curId );
   cageSelR = Math.round(  1 );
   cageSelC = Math.round(  1 );
   await sub_ClearCageInputs();
}
async function sub_ClearCageInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var id = 0;  /* INTEGER */ 
   var r2 = 0;  /* INTEGER */ var c2 = 0;  /* INTEGER */ var cnt = 0;  /* INTEGER */ 
   var ___v973197 = 0; ___l3631226: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v973197++;   if (___v973197 % 100 == 0) { await QB.autoLimit(); }
      var ___v5238035 = 0; ___l7779682: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v5238035++;   if (___v5238035 % 100 == 0) { await QB.autoLimit(); }
         id = Math.round( QB.arrayValue(cageId, [ r ,   c]).value );
         cnt = Math.round(  0 );
         var ___v3155264 = 0; ___l6104555: for ( r2=  1; (1 > 0) ? ( r2 <=  4) : ( r2 >=  4);  r2+=1) { if (QB.halted()) { return; } ___v3155264++;   if (___v3155264 % 100 == 0) { await QB.autoLimit(); }
            var ___v5213547 = 0; ___l4927331: for ( c2=  1; (1 > 0) ? ( c2 <=  4) : ( c2 >=  4);  c2+=1) { if (QB.halted()) { return; } ___v5213547++;   if (___v5213547 % 100 == 0) { await QB.autoLimit(); }
               if (QB.arrayValue(cageId, [ r2 ,   c2]).value  ==   id) {
                  cnt = Math.round(  cnt +  1 );
               }
            } 
         } 
         if ( cnt ==   1) {
            QB.arrayValue(cageGrid, [ r ,   c]).value = Math.round( QB.arrayValue(cageSol, [ r ,   c]).value );
            QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  1 );
         } else {
            QB.arrayValue(cageGrid, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
}
async function sub_InitCrossSumPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   hintStage = Math.round(  0 );
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var attempt = 0;  /* INTEGER */ var maskOk = 0;  /* INTEGER */ 
   var runLen = 0;  /* INTEGER */ var ok = 0;  /* INTEGER */ 
   var openR = QB.initArray([{l: 1,u: 16}], 0);  /* INTEGER */ var openC = QB.initArray([{l: 1,u: 16}], 0);  /* INTEGER */ var openCnt = 0;  /* INTEGER */ 
   var stepsLeft = 0;  /* LONG */ 
   var ___v5967098 = 0; ___l4422647: for ( attempt=  1; (1 > 0) ? ( attempt <=  12) : ( attempt >=  12);  attempt+=1) { if (QB.halted()) { return; } ___v5967098++;   if (___v5967098 % 100 == 0) { await QB.autoLimit(); }
      var ___v7810099 = 0; ___l5693486: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v7810099++;   if (___v7810099 % 100 == 0) { await QB.autoLimit(); }
         var ___v4946421 = 0; ___l4447932: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4946421++;   if (___v4946421 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(crossShaded, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(crossSol, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(crossGrid, [ r ,   c]).value = Math.round(  0 );
         } 
      } 
      if (QB.func_Rnd() < 0.70) {
         QB.arrayValue(crossShaded, [ 1 ,   1]).value = Math.round(  1 );
      }
      if (QB.func_Rnd() < 0.65) {
         QB.arrayValue(crossShaded, [ 1 ,   4]).value = Math.round(  1 );
      }
      if (QB.func_Rnd() < 0.45) {
         QB.arrayValue(crossShaded, [ 3 ,   1]).value = Math.round(  1 );
      }
      if (QB.func_Rnd() < 0.45) {
         QB.arrayValue(crossShaded, [ 4 ,   1]).value = Math.round(  1 );
      }
      if (QB.func_Rnd() < 0.45) {
         QB.arrayValue(crossShaded, [ 4 ,   2]).value = Math.round(  1 );
      }
      maskOk = Math.round(  1 );
      var ___v9117169 = 0; ___l4089990: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v9117169++;   if (___v9117169 % 100 == 0) { await QB.autoLimit(); }
         runLen = Math.round(  0 );
         var ___v1148530 = 0; ___l3536975: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v1148530++;   if (___v1148530 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
               runLen = Math.round(  runLen +  1 );
            } else {
               if ( runLen ==   1) {
                  maskOk = Math.round(  0 );
               }
               runLen = Math.round(  0 );
            }
         } 
         if ( runLen ==   1) {
            maskOk = Math.round(  0 );
         }
      } 
      var ___v4882438 = 0; ___l7575949: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4882438++;   if (___v4882438 % 100 == 0) { await QB.autoLimit(); }
         runLen = Math.round(  0 );
         var ___v2552551 = 0; ___l71735: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2552551++;   if (___v2552551 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
               runLen = Math.round(  runLen +  1 );
            } else {
               if ( runLen ==   1) {
                  maskOk = Math.round(  0 );
               }
               runLen = Math.round(  0 );
            }
         } 
         if ( runLen ==   1) {
            maskOk = Math.round(  0 );
         }
      } 
      if ( maskOk ==   1) {
         openCnt = Math.round(  0 );
         var ___v3168039 = 0; ___l2838984: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v3168039++;   if (___v3168039 % 100 == 0) { await QB.autoLimit(); }
            var ___v7967688 = 0; ___l5490810: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v7967688++;   if (___v7967688 % 100 == 0) { await QB.autoLimit(); }
               if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
                  openCnt = Math.round(  openCnt +  1 );
                  QB.arrayValue(openR, [ openCnt]).value = Math.round(  r );
                  QB.arrayValue(openC, [ openCnt]).value = Math.round(  c );
               }
            } 
         } 
         if ( openCnt >=  4) {
            stepsLeft = Math.round(  4000 );
            ok = Math.round( (await func_FillCrossSol(  1,   openR ,   openC ,    openCnt,    stepsLeft)) );
            if ( ok ==   1) {
               break ___l4422647;
            }
         }
      }
   } 
   if ( ok !=   1) {
      var ___v9506810 = 0; ___l4076484: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v9506810++;   if (___v9506810 % 100 == 0) { await QB.autoLimit(); }
         var ___v3439473 = 0; ___l8820691: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v3439473++;   if (___v3439473 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(crossShaded, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(crossSol, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(crossGrid, [ r ,   c]).value = Math.round(  0 );
         } 
      } 
      QB.arrayValue(crossShaded, [ 1 ,   1]).value = Math.round(  1 );
      QB.arrayValue(crossShaded, [ 1 ,   4]).value = Math.round(  1 );
      QB.arrayValue(crossShaded, [ 3 ,   1]).value = Math.round(  1 );
      QB.arrayValue(crossShaded, [ 4 ,   1]).value = Math.round(  1 );
      QB.arrayValue(crossShaded, [ 4 ,   2]).value = Math.round(  1 );
      QB.arrayValue(crossSol, [ 1 ,   2]).value = Math.round(  8 );
      QB.arrayValue(crossSol, [ 1 ,   3]).value = Math.round(  9 );
      QB.arrayValue(crossSol, [ 2 ,   1]).value = Math.round(  3 );
      QB.arrayValue(crossSol, [ 2 ,   2]).value = Math.round(  4 );
      QB.arrayValue(crossSol, [ 2 ,   3]).value = Math.round(  5 );
      QB.arrayValue(crossSol, [ 2 ,   4]).value = Math.round(  6 );
      QB.arrayValue(crossSol, [ 3 ,   2]).value = Math.round(  7 );
      QB.arrayValue(crossSol, [ 3 ,   3]).value = Math.round(  2 );
      QB.arrayValue(crossSol, [ 4 ,   3]).value = Math.round(  6 );
      QB.arrayValue(crossSol, [ 4 ,   4]).value = Math.round(  3 );
   }
   var ___v4558539 = 0; ___l3776851: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4558539++;   if (___v4558539 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(crossRowClue, [ r]).value = Math.round(  0 );
      QB.arrayValue(crossColClue, [ r]).value = Math.round(  0 );
   } 
   var ___v1156017 = 0; ___l3707005: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1156017++;   if (___v1156017 % 100 == 0) { await QB.autoLimit(); }
      var ___v4266222 = 0; ___l6000755: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4266222++;   if (___v4266222 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            QB.arrayValue(crossRowClue, [ r]).value = Math.round( QB.arrayValue(crossRowClue, [ r]).value  + QB.arrayValue(crossSol, [ r ,   c]).value );
            QB.arrayValue(crossColClue, [ c]).value = Math.round( QB.arrayValue(crossColClue, [ c]).value  + QB.arrayValue(crossSol, [ r ,   c]).value );
         }
      } 
   } 
   crossSelR = Math.round(  1 );
   crossSelC = Math.round(  1 );
   var ___v854257 = 0; ___l7945775: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v854257++;   if (___v854257 % 100 == 0) { await QB.autoLimit(); }
      var ___v2512302 = 0; ___l2162381: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v2512302++;   if (___v2512302 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            crossSelR = Math.round(  r );
            crossSelC = Math.round(  c );
            return;
         }
      } 
   } 
}
async function func_FillCrossSol(idx/*INTEGER*/,openR/*INTEGER*/,openC/*INTEGER*/,openCnt/*INTEGER*/,stepsLeft/*LONG*/) {
if (QB.halted()) { return; }; idx = Math.round(idx); openCnt = Math.round(openCnt); stepsLeft = Math.round(stepsLeft); 
var FillCrossSol = null;
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var t = 0;  /* INTEGER */ 
   var digits = QB.initArray([{l: 1,u: 9}], 0);  /* INTEGER */ 
   if ( stepsLeft <=  0) {
      FillCrossSol = Math.round(  0 );
      return FillCrossSol;
   }
   stepsLeft = Math.round(  stepsLeft -  1 );
   if ( idx > openCnt) {
      FillCrossSol = Math.round(  1 );
      return FillCrossSol;
   }
   var ___v3726212 = 0; ___l5514662: for ( i=  1; (1 > 0) ? ( i <=  9) : ( i >=  9);  i+=1) { if (QB.halted()) { return; } ___v3726212++;   if (___v3726212 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(digits, [ i]).value = Math.round(  i );
   } 
   var ___v6274931 = 0; ___l9310678: for ( i=  9; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v6274931++;   if (___v6274931 % 100 == 0) { await QB.autoLimit(); }
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(digits, [ i]).value );
      QB.arrayValue(digits, [ i]).value = Math.round( QB.arrayValue(digits, [ j]).value );
      QB.arrayValue(digits, [ j]).value = Math.round(  t );
   } 
   r = Math.round( QB.arrayValue(openR, [ idx]).value );
   c = Math.round( QB.arrayValue(openC, [ idx]).value );
   var ___v8825225 = 0; ___l1104216: for ( i=  1; (1 > 0) ? ( i <=  9) : ( i >=  9);  i+=1) { if (QB.halted()) { return; } ___v8825225++;   if (___v8825225 % 100 == 0) { await QB.autoLimit(); }
      if ((await func_IsValidCrossRunDigit(  r,    c,   QB.arrayValue(digits, [ i]).value))  ==   1) {
         QB.arrayValue(crossSol, [ r ,   c]).value = Math.round( QB.arrayValue(digits, [ i]).value );
         if ((await func_FillCrossSol(  idx +  1,   openR ,   openC ,    openCnt,    stepsLeft))  ==   1) {
            FillCrossSol = Math.round(  1 );
            return FillCrossSol;
         }
         QB.arrayValue(crossSol, [ r ,   c]).value = Math.round(  0 );
      }
   } 
   FillCrossSol = Math.round(  0 );
return FillCrossSol;
}
async function func_IsValidCrossRunDigit(r/*INTEGER*/,c/*INTEGER*/,v/*INTEGER*/) {
if (QB.halted()) { return; }; r = Math.round(r); c = Math.round(c); v = Math.round(v); 
var IsValidCrossRunDigit = null;
/* implicit variables: */ 
   var k = 0;  /* INTEGER */ 
   var ___v3284211 = 0; ___l910612: for ( k=  c -  1; ( - 1 > 0) ? ( k <=  1) : ( k >=  1);  k+= - 1) { if (QB.halted()) { return; } ___v3284211++;   if (___v3284211 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ r ,   k]).value  ==   1) {
         break ___l910612;
      }
      if (QB.arrayValue(crossSol, [ r ,   k]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   var ___v1972219 = 0; ___l7149131: for ( k=  c +  1; (1 > 0) ? ( k <=  4) : ( k >=  4);  k+=1) { if (QB.halted()) { return; } ___v1972219++;   if (___v1972219 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ r ,   k]).value  ==   1) {
         break ___l7149131;
      }
      if (QB.arrayValue(crossSol, [ r ,   k]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   var ___v2178447 = 0; ___l124415: for ( k=  r -  1; ( - 1 > 0) ? ( k <=  1) : ( k >=  1);  k+= - 1) { if (QB.halted()) { return; } ___v2178447++;   if (___v2178447 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ k ,   c]).value  ==   1) {
         break ___l124415;
      }
      if (QB.arrayValue(crossSol, [ k ,   c]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   var ___v7161945 = 0; ___l3359489: for ( k=  r +  1; (1 > 0) ? ( k <=  4) : ( k >=  4);  k+=1) { if (QB.halted()) { return; } ___v7161945++;   if (___v7161945 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ k ,   c]).value  ==   1) {
         break ___l3359489;
      }
      if (QB.arrayValue(crossSol, [ k ,   c]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   IsValidCrossRunDigit = Math.round(  1 );
return IsValidCrossRunDigit;
}
async function sub_ClearCrossSumInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v5160398 = 0; ___l5592833: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5160398++;   if (___v5160398 % 100 == 0) { await QB.autoLimit(); }
      var ___v469233 = 0; ___l8752014: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v469233++;   if (___v469233 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(crossGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
}
async function sub_InitOtherPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var rowHas = 0;  /* INTEGER */ var colHas = 0;  /* INTEGER */ 
   hintStage = Math.round(  0 );
   if ( nonoSize < 5 |  nonoSize > 10) {
      nonoSize = Math.round(  5 );
   }
   var ___v3153527 = 0; ___l9716380: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v3153527++;   if (___v3153527 % 100 == 0) { await QB.autoLimit(); }
      rowHas = Math.round(  0 );
      var ___v6455239 = 0; ___l6181321: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v6455239++;   if (___v6455239 % 100 == 0) { await QB.autoLimit(); }
         if (QB.func_Rnd() < 0.58) {
            QB.arrayValue(otherSol, [ r ,   c]).value = Math.round(  1 );
            rowHas = Math.round(  1 );
         } else {
            QB.arrayValue(otherSol, [ r ,   c]).value = Math.round(  0 );
         }
      } 
      if ( rowHas ==   0) {
         QB.arrayValue(otherSol, [ r ,  (QB.func_Int( QB.func_Rnd() *  nonoSize))  +  1]).value = Math.round(  1 );
      }
   } 
   var ___v3458247 = 0; ___l9436584: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v3458247++;   if (___v3458247 % 100 == 0) { await QB.autoLimit(); }
      colHas = Math.round(  0 );
      var ___v7073699 = 0; ___l9371163: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v7073699++;   if (___v7073699 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(otherSol, [ r ,   c]).value  ==   1) {
            colHas = Math.round(  1 );
         }
      } 
      if ( colHas ==   0) {
         QB.arrayValue(otherSol, [(QB.func_Int( QB.func_Rnd() *  nonoSize))  +  1 ,   c]).value = Math.round(  1 );
      }
   } 
   var ___v9908178 = 0; ___l9517239: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v9908178++;   if (___v9908178 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(otherRowClue, [ r]).value = (await func_BuildRowClue(  r));
   } 
   var ___v3077177 = 0; ___l2445688: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v3077177++;   if (___v3077177 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(otherColClue, [ c]).value = (await func_BuildColClue(  c));
   } 
   await sub_ClearOtherInputs();
}
async function func_BuildRowClue(r/*INTEGER*/) {
if (QB.halted()) { return; }; r = Math.round(r); 
var BuildRowClue = null;
/* implicit variables: */ 
   var c = 0;  /* INTEGER */ var runLen = 0;  /* INTEGER */ var outS = '';  /* STRING */ 
   outS = "";
   runLen = Math.round(  0 );
   var ___v5526390 = 0; ___l8325654: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v5526390++;   if (___v5526390 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(otherSol, [ r ,   c]).value  ==   1) {
         runLen = Math.round(  runLen +  1 );
      } else if ( runLen > 0) {
         if ((QB.func_Len(  outS))  > 0) {
            outS =  outS + "-";
         }
         outS =  outS + (QB.func__Trim( (QB.func_Str(  runLen))));
         runLen = Math.round(  0 );
      }
   } 
   if ( runLen > 0) {
      if ((QB.func_Len(  outS))  > 0) {
         outS =  outS + "-";
      }
      outS =  outS + (QB.func__Trim( (QB.func_Str(  runLen))));
   }
   if ((QB.func_Len(  outS))  ==   0) {
      outS = "0";
   }
   BuildRowClue =  outS;
return BuildRowClue;
}
async function func_BuildColClue(c/*INTEGER*/) {
if (QB.halted()) { return; }; c = Math.round(c); 
var BuildColClue = null;
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var runLen = 0;  /* INTEGER */ var outS = '';  /* STRING */ 
   outS = "";
   runLen = Math.round(  0 );
   var ___v7923313 = 0; ___l1960680: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v7923313++;   if (___v7923313 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(otherSol, [ r ,   c]).value  ==   1) {
         runLen = Math.round(  runLen +  1 );
      } else if ( runLen > 0) {
         if ((QB.func_Len(  outS))  > 0) {
            outS =  outS + "-";
         }
         outS =  outS + (QB.func__Trim( (QB.func_Str(  runLen))));
         runLen = Math.round(  0 );
      }
   } 
   if ( runLen > 0) {
      if ((QB.func_Len(  outS))  > 0) {
         outS =  outS + "-";
      }
      outS =  outS + (QB.func__Trim( (QB.func_Str(  runLen))));
   }
   if ((QB.func_Len(  outS))  ==   0) {
      outS = "0";
   }
   BuildColClue =  outS;
return BuildColClue;
}
async function sub_ClearOtherInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v7681658 = 0; ___l6113904: for ( r=  1; (1 > 0) ? ( r <=  10) : ( r >=  10);  r+=1) { if (QB.halted()) { return; } ___v7681658++;   if (___v7681658 % 100 == 0) { await QB.autoLimit(); }
      var ___v4181079 = 0; ___l1434817: for ( c=  1; (1 > 0) ? ( c <=  10) : ( c >=  10);  c+=1) { if (QB.halted()) { return; } ___v4181079++;   if (___v4181079 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(otherGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
}
async function sub_SaveSynthesisSnapshot() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   savedPoolCount = Math.round(  poolCount );
   var ___v5744710 = 0; ___l5800081: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v5744710++;   if (___v5744710 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(savedPool, [ i]).value = Math.round( QB.arrayValue(poolNums, [ i]).value );
   } 
   savedTarget = Math.round(  targetNum );
   savedHint =  hintText;
}
async function sub_RestoreSynthesisSnapshot() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   poolCount = Math.round(  savedPoolCount );
   var ___v2437021 = 0; ___l8380916: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v2437021++;   if (___v2437021 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolNums, [ i]).value = Math.round( QB.arrayValue(savedPool, [ i]).value );
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
   targetNum = Math.round(  savedTarget );
   hintText =  savedHint;
}
async function sub_GenerateVerified24() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var attempt = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var nums = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var sol = '';  /* STRING */ 
   var ___v1244476 = 0; ___l6249540: for ( attempt=  1; (1 > 0) ? ( attempt <=  80) : ( attempt >=  80);  attempt+=1) { if (QB.halted()) { return; } ___v1244476++;   if (___v1244476 % 100 == 0) { await QB.autoLimit(); }
      var ___v2701515 = 0; ___l3837184: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v2701515++;   if (___v2701515 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(nums, [ i]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
      } 
      sol = (await func_Solve4ToTarget( QB.arrayValue(nums, [ 1]).value ,   QB.arrayValue(nums, [ 2]).value ,   QB.arrayValue(nums, [ 3]).value ,   QB.arrayValue(nums, [ 4]).value ,    24));
      if ((QB.func_Len(  sol))  > 0) {
         poolCount = Math.round(  4 );
         var ___v524340 = 0; ___l8056155: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v524340++;   if (___v524340 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(poolNums, [ i]).value = Math.round( QB.arrayValue(nums, [ i]).value );
            QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
         } 
         targetNum = Math.round(  24 );
         hintText =  sol;
         await sub_SaveSynthesisSnapshot();
         statusMsg = "Use all 4 numbers once to make 24.";
         return;
      }
   } 
   poolCount = Math.round(  4 );
   QB.arrayValue(poolNums, [ 1]).value = Math.round(  3 );
   QB.arrayValue(poolNums, [ 2]).value = Math.round(  3 );
   QB.arrayValue(poolNums, [ 3]).value = Math.round(  8 );
   QB.arrayValue(poolNums, [ 4]).value = Math.round(  8 );
   var ___v8315016 = 0; ___l4398472: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v8315016++;   if (___v8315016 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
   targetNum = Math.round(  24 );
   hintText = "8 / (3 - 8 / 3)";
   await sub_SaveSynthesisSnapshot();
   statusMsg = "Use all 4 numbers once to make 24.";
}
async function sub_GenerateVerifiedCountdown() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var larges = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var t = 0;  /* INTEGER */ var attempt = 0;  /* INTEGER */ 
   var p = QB.initArray([{l: 1,u: 6}], 0);  /* INTEGER */ var tgt = 0;  /* INTEGER */ var sol = '';  /* STRING */ 
   QB.arrayValue(larges, [ 1]).value = Math.round(  25 );
   QB.arrayValue(larges, [ 2]).value = Math.round(  50 );
   QB.arrayValue(larges, [ 3]).value = Math.round(  75 );
   QB.arrayValue(larges, [ 4]).value = Math.round(  100 );
   var ___v9898388 = 0; ___l1823562: for ( attempt=  1; (1 > 0) ? ( attempt <=  40) : ( attempt >=  40);  attempt+=1) { if (QB.halted()) { return; } ___v9898388++;   if (___v9898388 % 100 == 0) { await QB.autoLimit(); }
      var ___v2354306 = 0; ___l6747517: for ( i=  4; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v2354306++;   if (___v2354306 % 100 == 0) { await QB.autoLimit(); }
         j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
         t = Math.round( QB.arrayValue(larges, [ i]).value );
         QB.arrayValue(larges, [ i]).value = Math.round( QB.arrayValue(larges, [ j]).value );
         QB.arrayValue(larges, [ j]).value = Math.round(  t );
      } 
      var ___v3307662 = 0; ___l8946415: for ( i=  1; (1 > 0) ? ( i <=  2) : ( i >=  2);  i+=1) { if (QB.halted()) { return; } ___v3307662++;   if (___v3307662 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(p, [ i]).value = Math.round( QB.arrayValue(larges, [ i]).value );
      } 
      var ___v6538745 = 0; ___l4686200: for ( i=  3; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v6538745++;   if (___v6538745 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(p, [ i]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  10))  +  1 );
      } 
      tgt = Math.round( (await func_BuildCountdownTarget( p ,    sol)) );
      if ( tgt >=  101 &  tgt <=  999) {
         poolCount = Math.round(  6 );
         var ___v2476404 = 0; ___l4891632: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v2476404++;   if (___v2476404 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(poolNums, [ i]).value = Math.round( QB.arrayValue(p, [ i]).value );
            QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
         } 
         targetNum = Math.round(  tgt );
         hintText =  sol;
         await sub_SaveSynthesisSnapshot();
         statusMsg = "Hit target using any subset of tiles.";
         return;
      }
   } 
   poolCount = Math.round(  6 );
   QB.arrayValue(poolNums, [ 1]).value = Math.round(  100 );
   QB.arrayValue(poolNums, [ 2]).value = Math.round(  75 );
   QB.arrayValue(poolNums, [ 3]).value = Math.round(  6 );
   QB.arrayValue(poolNums, [ 4]).value = Math.round(  4 );
   QB.arrayValue(poolNums, [ 5]).value = Math.round(  2 );
   QB.arrayValue(poolNums, [ 6]).value = Math.round(  1 );
   var ___v2636522 = 0; ___l8666791: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v2636522++;   if (___v2636522 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
   targetNum = Math.round(  697 );
   hintText = "(100 + 75) * 4 - (6 / 2)";
   await sub_SaveSynthesisSnapshot();
   statusMsg = "Hit target using any subset of tiles.";
}
async function func_BuildCountdownTarget(p/*INTEGER*/,solOut/*STRING*/) {
if (QB.halted()) { return; }; 
var BuildCountdownTarget = null;
/* implicit variables: */ 
   var a = 0;  /* INTEGER */ var b = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var d = 0;  /* INTEGER */ 
   var op1 = 0;  /* INTEGER */ var op2 = 0;  /* INTEGER */ var op3 = 0;  /* INTEGER */ 
   var v = 0;  /* DOUBLE */ var e1 = '';  /* STRING */ var e2 = '';  /* STRING */ var e3 = '';  /* STRING */ 
   a = Math.round( QB.arrayValue(p, [ 1]).value );
   b = Math.round( QB.arrayValue(p, [ 2]).value );
   c = Math.round( QB.arrayValue(p, [ 3]).value );
   d = Math.round( QB.arrayValue(p, [(QB.func_Int( QB.func_Rnd() *  3))  +  4]).value );
   op1 = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
   op2 = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
   op3 = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
   v = (await func_ApplyOp(  a,    b,    op1,    e1));
   if ( v < 0) {
      BuildCountdownTarget = Math.round(  0 );
      return BuildCountdownTarget;
   }
   v = (await func_ApplyOp(  v,    c,    op2,    e2));
   if ( v < 0) {
      BuildCountdownTarget = Math.round(  0 );
      return BuildCountdownTarget;
   }
   v = (await func_ApplyOp(  v,    d,    op3,    e3));
   if ((QB.func_Abs(  v - (QB.func_Int(  v +  0.5))))  < 0.0001 &  v >=  101 &  v <=  999) {
      solOut = "("  +  e1 + " "  + (await func_OpSym(  op2))  + " "  + (QB.func__Trim( (QB.func_Str(  c))))  + ") "  + (await func_OpSym(  op3))  + " "  + (QB.func__Trim( (QB.func_Str(  d))));
      BuildCountdownTarget = Math.round( (QB.func_Int(  v +  0.5)) );
   } else {
      BuildCountdownTarget = Math.round(  0 );
   }
return BuildCountdownTarget;
}
async function func_ApplyOp(x/*DOUBLE*/,y/*DOUBLE*/,op/*INTEGER*/,desc/*STRING*/) {
if (QB.halted()) { return; }; op = Math.round(op); 
var ApplyOp = null;
/* implicit variables: */ 
   ___v9568310: { var ___v4979649 =  op; 
      if (___v4979649 ==  1) {___v7823202: { 
      ApplyOp =  x +  y;
      desc = (await func_FormatNum(  x))  + "+"  + (await func_FormatNum(  y));
      } } else if (___v4979649 ==  2) {___v6370903: { 
      ApplyOp =  x -  y;
      desc = (await func_FormatNum(  x))  + "-"  + (await func_FormatNum(  y));
      } } else if (___v4979649 ==  3) {___v2665666: { 
      ApplyOp =  x *  y;
      desc = (await func_FormatNum(  x))  + "*"  + (await func_FormatNum(  y));
      } } else { ___v2342780: { 
      if ((QB.func_Abs(  y))  < 0.0001) {
         ApplyOp =  -  1;
      } else {
         ApplyOp =  x /  y;
         desc = (await func_FormatNum(  x))  + "/"  + (await func_FormatNum(  y));
      }
    }  } } 
return ApplyOp;
}
async function func_OpSym(op/*INTEGER*/) {
if (QB.halted()) { return; }; op = Math.round(op); 
var OpSym = null;
/* implicit variables: */ 
   ___v3826483: { var ___v4502234 =  op; 
      if (___v4502234 ==  1) {___v320898: { 
      OpSym = "+";
      } } else if (___v4502234 ==  2) {___v1811166: { 
      OpSym = "-";
      } } else if (___v4502234 ==  3) {___v1294829: { 
      OpSym = "*";
      } } else { ___v355436: { 
      OpSym = "/";
    }  } } 
return OpSym;
}
async function sub_GenerateVerifiedKrypto() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var attempt = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var nums = QB.initArray([{l: 1,u: 5}], 0);  /* INTEGER */ var tgt = 0;  /* INTEGER */ var sol = '';  /* STRING */ 
   var vals = QB.initArray([{l: 1,u: 5}], 0);  /* DOUBLE */ var exprs = QB.initArray([{l: 1,u: 5}], '');  /* STRING */ 
   var ___v2393024 = 0; ___l2513826: for ( attempt=  1; (1 > 0) ? ( attempt <=  40) : ( attempt >=  40);  attempt+=1) { if (QB.halted()) { return; } ___v2393024++;   if (___v2393024 % 100 == 0) { await QB.autoLimit(); }
      var ___v1983761 = 0; ___l567321: for ( i=  1; (1 > 0) ? ( i <=  5) : ( i >=  5);  i+=1) { if (QB.halted()) { return; } ___v1983761++;   if (___v1983761 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(nums, [ i]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  14))  +  1 );
         QB.arrayValue(vals, [ i]).value = QB.arrayValue(nums, [ i]).value;
         QB.arrayValue(exprs, [ i]).value = (QB.func__Trim( (QB.func_Str( QB.arrayValue(nums, [ i]).value))));
      } 
      tgt = Math.round( (QB.func_Int( QB.func_Rnd() *  23))  +  3 );
      sol = (await func_FindExprRecursive( vals ,   exprs ,    5,    tgt));
      if ((QB.func_Len(  sol))  > 0) {
         poolCount = Math.round(  5 );
         var ___v4572363 = 0; ___l1791449: for ( i=  1; (1 > 0) ? ( i <=  5) : ( i >=  5);  i+=1) { if (QB.halted()) { return; } ___v4572363++;   if (___v4572363 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(poolNums, [ i]).value = Math.round( QB.arrayValue(nums, [ i]).value );
            QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
         } 
         targetNum = Math.round(  tgt );
         hintText =  sol;
         await sub_SaveSynthesisSnapshot();
         statusMsg = "Use all 5 cards once to match target.";
         return;
      }
   } 
   poolCount = Math.round(  5 );
   QB.arrayValue(poolNums, [ 1]).value = Math.round(  2 );
   QB.arrayValue(poolNums, [ 2]).value = Math.round(  5 );
   QB.arrayValue(poolNums, [ 3]).value = Math.round(  7 );
   QB.arrayValue(poolNums, [ 4]).value = Math.round(  11 );
   QB.arrayValue(poolNums, [ 5]).value = Math.round(  14 );
   var ___v9317538 = 0; ___l6492683: for ( i=  1; (1 > 0) ? ( i <=  5) : ( i >=  5);  i+=1) { if (QB.halted()) { return; } ___v9317538++;   if (___v9317538 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
   targetNum = Math.round(  19 );
   hintText = "(14 / 7) * 5 + 11 - 2";
   await sub_SaveSynthesisSnapshot();
   statusMsg = "Use all 5 cards once to match target.";
}
async function sub_GenerateVerifiedMathler() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var attempt = 0;  /* INTEGER */ var a = 0;  /* INTEGER */ var b = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var op = 0;  /* INTEGER */ 
   var eq = '';  /* STRING */ var errF = 0;  /* INTEGER */ var valRes = 0;  /* DOUBLE */ 
   var ___v53895 = 0; ___l6960528: for ( attempt=  1; (1 > 0) ? ( attempt <=  60) : ( attempt >=  60);  attempt+=1) { if (QB.halted()) { return; } ___v53895++;   if (___v53895 % 100 == 0) { await QB.autoLimit(); }
      op = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      ___v3949174: { var ___v9581780 =  op; 
         if (___v9581780 ==  1) {___v3868843: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "*"  + (QB.func__Trim( (QB.func_Str(  b))))  + "-"  + (QB.func__Trim( (QB.func_Str(  c))));
         } } else if (___v9581780 ==  2) {___v9419284: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  7))  +  2 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  7))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "*"  + (QB.func__Trim( (QB.func_Str(  b))))  + "+"  + (QB.func__Trim( (QB.func_Str(  c))));
         } } else if (___v9581780 ==  3) {___v3714616: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  18))  +  10 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  2 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "+"  + (QB.func__Trim( (QB.func_Str(  b))))  + "/"  + (QB.func__Trim( (QB.func_Str(  c))));
         } } else { ___v7363654: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  19))  +  12 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  2 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "-"  + (QB.func__Trim( (QB.func_Str(  b))))  + "/"  + (QB.func__Trim( (QB.func_Str(  c))));
       }  } } 
      if ((QB.func_Len(  eq))  ==   6) {
         valRes = (await func_EvalExpression(  eq,    errF));
         if ( errF ==   0 & (QB.func_Abs(  valRes - (QB.func_Int(  valRes +  0.5))))  < 0.0001 &  valRes >=  1 &  valRes <=  99) {
            savedMathSecret =  eq;
            savedMathTarget = Math.round( (QB.func_Int(  valRes +  0.5)) );
            await sub_ResetMathlerBoard(  eq,    savedMathTarget);
            statusMsg = "Find 6-char equation = "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))));
            return;
         }
      }
   } 
   savedMathSecret = "21-6/2";
   savedMathTarget = Math.round(  18 );
   await sub_ResetMathlerBoard(  savedMathSecret,    savedMathTarget);
   statusMsg = "Find 6-char equation = 18";
}
async function sub_ResetMathlerBoard(sec/*STRING*/,tgt/*INTEGER*/) {
if (QB.halted()) { return; }; tgt = Math.round(tgt); 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   mathlerSecret =  sec;
   mathlerTarget = Math.round(  tgt );
   mathlerCurRow = Math.round(  1 );
   mathlerOver = Math.round(  0 );
   mathlerWon = Math.round(  0 );
   var ___v2283399 = 0; ___l8686436: for ( r=  1; (1 > 0) ? ( r <=  6) : ( r >=  6);  r+=1) { if (QB.halted()) { return; } ___v2283399++;   if (___v2283399 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(mathlerGuesses, [ r]).value = "";
      var ___v2344793 = 0; ___l5671586: for ( c=  1; (1 > 0) ? ( c <=  6) : ( c >=  6);  c+=1) { if (QB.halted()) { return; } ___v2344793++;   if (___v2344793 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(mathlerMarks, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
}
async function func_Solve4ToTarget(n1/*INTEGER*/,n2/*INTEGER*/,n3/*INTEGER*/,n4/*INTEGER*/,tgt/*INTEGER*/) {
if (QB.halted()) { return; }; n1 = Math.round(n1); n2 = Math.round(n2); n3 = Math.round(n3); n4 = Math.round(n4); tgt = Math.round(tgt); 
var Solve4ToTarget = null;
/* implicit variables: */ 
   var vals = QB.initArray([{l: 1,u: 4}], 0);  /* DOUBLE */ var exprs = QB.initArray([{l: 1,u: 4}], '');  /* STRING */ 
   QB.arrayValue(vals, [ 1]).value =  n1;
   QB.arrayValue(exprs, [ 1]).value = (QB.func__Trim( (QB.func_Str(  n1))));
   QB.arrayValue(vals, [ 2]).value =  n2;
   QB.arrayValue(exprs, [ 2]).value = (QB.func__Trim( (QB.func_Str(  n2))));
   QB.arrayValue(vals, [ 3]).value =  n3;
   QB.arrayValue(exprs, [ 3]).value = (QB.func__Trim( (QB.func_Str(  n3))));
   QB.arrayValue(vals, [ 4]).value =  n4;
   QB.arrayValue(exprs, [ 4]).value = (QB.func__Trim( (QB.func_Str(  n4))));
   Solve4ToTarget = (await func_FindExprRecursive( vals ,   exprs ,    4,    tgt));
return Solve4ToTarget;
}
async function func_FindExprRecursive(vals/*DOUBLE*/,exprs/*STRING*/,cnt/*INTEGER*/,tgt/*DOUBLE*/) {
if (QB.halted()) { return; }; cnt = Math.round(cnt); 
var FindExprRecursive = null;
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var k = 0;  /* INTEGER */ var idx = 0;  /* INTEGER */ var op = 0;  /* INTEGER */ 
   var nextVals = QB.initArray([{l: 1,u: 5}], 0);  /* DOUBLE */ var nextExprs = QB.initArray([{l: 1,u: 5}], '');  /* STRING */ 
   var resVal = 0;  /* DOUBLE */ var resExpr = '';  /* STRING */ var subSol = '';  /* STRING */ 
   var aStr = '';  /* STRING */ var bStr = '';  /* STRING */ 
   if ( cnt ==   1) {
      if ((QB.func_Abs( QB.arrayValue(vals, [ 1]).value  -  tgt))  < 0.0001) {
         FindExprRecursive = QB.arrayValue(exprs, [ 1]).value;
      } else {
         FindExprRecursive = "";
      }
      return FindExprRecursive;
   }
   var ___v9950562 = 0; ___l3686867: for ( i=  1; (1 > 0) ? ( i <=  cnt) : ( i >=  cnt);  i+=1) { if (QB.halted()) { return; } ___v9950562++;   if (___v9950562 % 100 == 0) { await QB.autoLimit(); }
      var ___v6881481 = 0; ___l7164728: for ( j=  1; (1 > 0) ? ( j <=  cnt) : ( j >=  cnt);  j+=1) { if (QB.halted()) { return; } ___v6881481++;   if (___v6881481 % 100 == 0) { await QB.autoLimit(); }
         if ( i !=   j) {
            idx = Math.round(  0 );
            var ___v570796 = 0; ___l5528463: for ( k=  1; (1 > 0) ? ( k <=  cnt) : ( k >=  cnt);  k+=1) { if (QB.halted()) { return; } ___v570796++;   if (___v570796 % 100 == 0) { await QB.autoLimit(); }
               if ( k !=   i &  k !=   j) {
                  idx = Math.round(  idx +  1 );
                  QB.arrayValue(nextVals, [ idx]).value = QB.arrayValue(vals, [ k]).value;
                  QB.arrayValue(nextExprs, [ idx]).value = QB.arrayValue(exprs, [ k]).value;
               }
            } 
            if ((QB.func_InStr( QB.arrayValue(exprs, [ i]).value ,   " "))  > 0) {
               aStr = "("  + QB.arrayValue(exprs, [ i]).value  + ")";
            } else {
               aStr = QB.arrayValue(exprs, [ i]).value;
            }
            if ((QB.func_InStr( QB.arrayValue(exprs, [ j]).value ,   " "))  > 0) {
               bStr = "("  + QB.arrayValue(exprs, [ j]).value  + ")";
            } else {
               bStr = QB.arrayValue(exprs, [ j]).value;
            }
            var ___v573939 = 0; ___l9368967: for ( op=  1; (1 > 0) ? ( op <=  4) : ( op >=  4);  op+=1) { if (QB.halted()) { return; } ___v573939++;   if (___v573939 % 100 == 0) { await QB.autoLimit(); }
               if (( op ==   1 |  op ==   3)  &  i > j) {
               } else {
                  resVal = (await func_EvalPair( QB.arrayValue(vals, [ i]).value ,   QB.arrayValue(vals, [ j]).value ,    op));
                  if ( resVal > - 99999) {
                     resExpr =  aStr + " "  + (await func_OpSym(  op))  + " "  +  bStr;
                     QB.arrayValue(nextVals, [ cnt -  1]).value =  resVal;
                     QB.arrayValue(nextExprs, [ cnt -  1]).value =  resExpr;
                     subSol = (await func_FindExprRecursive( nextVals ,   nextExprs ,    cnt -  1,    tgt));
                     if ((QB.func_Len(  subSol))  > 0) {
                        FindExprRecursive =  subSol;
                        return FindExprRecursive;
                     }
                  }
               }
            } 
         }
      } 
   } 
   FindExprRecursive = "";
return FindExprRecursive;
}
async function func_EvalPair(a/*DOUBLE*/,b/*DOUBLE*/,op/*INTEGER*/) {
if (QB.halted()) { return; }; op = Math.round(op); 
var EvalPair = null;
/* implicit variables: */ 
   ___v6796079: { var ___v6035562 =  op; 
      if (___v6035562 ==  1) {___v9953372: { 
      EvalPair =  a +  b;
      } } else if (___v6035562 ==  2) {___v3539964: { 
      EvalPair =  a -  b;
      } } else if (___v6035562 ==  3) {___v5479773: { 
      EvalPair =  a *  b;
      } } else { ___v5936592: { 
      if ((QB.func_Abs(  b))  < 0.0001) {
         EvalPair =  -  100000;
      } else {
         EvalPair =  a /  b;
      }
    }  } } 
return EvalPair;
}
async function func_ExtractFirstStep(sol/*STRING*/) {
if (QB.halted()) { return; }; 
var ExtractFirstStep = null;
/* implicit variables: */ 
   var openPos = 0;  /* INTEGER */ var closePos = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ 
   var chunk = '';  /* STRING */ var errF = 0;  /* INTEGER */ var v = 0;  /* DOUBLE */ 
   openPos = Math.round(  0 );
   closePos = Math.round(  0 );
   var ___v7821182 = 0; ___l2612399: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  sol))) : ( i >= (QB.func_Len(  sol)));  i+=1) { if (QB.halted()) { return; } ___v7821182++;   if (___v7821182 % 100 == 0) { await QB.autoLimit(); }
      if ((QB.func_Mid(  sol,    i,    1))  ==  "(" ) {
         openPos = Math.round(  i );
      } else if ((QB.func_Mid(  sol,    i,    1))  ==  ")"  &  openPos > 0) {
         closePos = Math.round(  i );
         break ___l2612399;
      }
   } 
   if ( openPos > 0 &  closePos > openPos) {
      chunk = (QB.func_Mid(  sol,    openPos +  1,    closePos -  openPos -  1));
   } else {
      var spCount = 0;  /* INTEGER */ var cutPos = 0;  /* INTEGER */ 
      spCount = Math.round(  0 );
      cutPos = Math.round( (QB.func_Len(  sol)) );
      var ___v2616968 = 0; ___l8361216: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  sol))) : ( i >= (QB.func_Len(  sol)));  i+=1) { if (QB.halted()) { return; } ___v2616968++;   if (___v2616968 % 100 == 0) { await QB.autoLimit(); }
         if ((QB.func_Mid(  sol,    i,    1))  ==  " " ) {
            spCount = Math.round(  spCount +  1 );
            if ( spCount ==   3) {
               cutPos = Math.round(  i -  1 );
               break ___l8361216;
            }
         }
      } 
      chunk = (QB.func_Left(  sol,    cutPos));
   }
   v = (await func_EvalExpression(  chunk,    errF));
   if ( errF ==   0) {
      ExtractFirstStep =  chunk + " = "  + (await func_FormatNum(  v));
   } else {
      ExtractFirstStep =  chunk;
   }
return ExtractFirstStep;
}
async function sub_HandleClick(act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var idx = 0;  /* INTEGER */ var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var p = 0;  /* INTEGER */ 
   var pageSize = 0;  /* INTEGER */ var maxPage = 0;  /* INTEGER */ 
   var hPickRow = 0;  /* INTEGER */ var hIdx = 0;  /* INTEGER */ var hCell = 0;  /* INTEGER */ var hLine = '';  /* STRING */ 
   var openParens = 0;  /* INTEGER */ var k = 0;  /* INTEGER */ 
   ___v1289297: { var ___v9097149 =  act; 
      if (___v9097149 == "PAGE") {___v1689780: { 
      modePage = Math.round( ( modePage +  1)  %  4 );
      if ( modePage ==   3) {
         await sub_SetupMode(  13,    0);
      } else if ( appMode ==   13) {
         await sub_SetupMode(  1,    0);
      }
      await sub_QueueTone(  500,    35);
      } } else if (___v9097149 == "MODE") {___v3932545: { 
      await sub_QueueTone(  520,    45);
      await sub_SetupMode( (QB.func_Val(  prm)) ,    0);
      } } else if (___v9097149 == "SOUND") {___v3746609: { 
      soundMuted = Math.round(  1 -  soundMuted );
      } } else if (___v9097149 == "RETRY_TOGGLE") {___v4052342: { 
      retryOnFail = Math.round(  1 -  retryOnFail );
      statusIsError = Math.round(  0 );
      if ( retryOnFail ==   1) {
         statusMsg = "Fail mode: RETRY same puzzle.";
      } else {
         statusMsg = "Fail mode: NEW puzzle on miss.";
      }
      } } else if (___v9097149 == "NEW") {___v5766369: { 
      await sub_QueueTone(  620,    50);
      await sub_SetupMode(  appMode,    0);
      } } else if (___v9097149 == "HINT") {___v7105613: { 
      statusIsError = Math.round(  0 );
      if ( appMode ==   4) {
         if ( mathlerOver ==   1) {
            return;
         }
         if ( hintStage ==   0) {
            hintStage = Math.round(  1 );
            QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = (QB.func_Left(  mathlerSecret,    2));
            statusMsg = "Hint 1: filled first 2 (HNT=more)";
            await sub_QueueTone(  640,    35);
         } else if ( hintStage ==   1) {
            hintStage = Math.round(  2 );
            QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = (QB.func_Left(  mathlerSecret,    4));
            statusMsg = "Hint 2: filled first 4 (HNT=full)";
            await sub_QueueTone(  700,    35);
         } else {
            hintStage = Math.round(  3 );
            QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value =  mathlerSecret;
            statusMsg = "Hint 3: "  +  mathlerSecret + " (tap SUBMIT)";
            await sub_QueueTone(  760,    45);
         }
      } else if ( appMode ==   5) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
         hLine = "";
         var ___v7360927 = 0; ___l518910: for ( hCell=  1; (1 > 0) ? ( hCell <=  4) : ( hCell >=  4);  hCell+=1) { if (QB.halted()) { return; } ___v7360927++;   if (___v7360927 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            if ( hPickRow) {
               QB.arrayValue(cageGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(cageSol, [ hIdx ,   hCell]).value );
               QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(cageSol, [ hIdx ,   hCell]).value))));
            } else {
               QB.arrayValue(cageGrid, [ hCell ,   hIdx]).value = Math.round( QB.arrayValue(cageSol, [ hCell ,   hIdx]).value );
               QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(cageSol, [ hCell ,   hIdx]).value))));
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   6) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
         hLine = "";
         var ___v9641664 = 0; ___l7464150: for ( hCell=  1; (1 > 0) ? ( hCell <=  4) : ( hCell >=  4);  hCell+=1) { if (QB.halted()) { return; } ___v9641664++;   if (___v9641664 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            if ( hPickRow) {
               if (QB.arrayValue(crossShaded, [ hIdx ,   hCell]).value  ==   1) {
                  hLine =  hLine + "#";
               } else {
                  QB.arrayValue(crossGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(crossSol, [ hIdx ,   hCell]).value );
                  QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
                  hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossSol, [ hIdx ,   hCell]).value))));
               }
            } else {
               if (QB.arrayValue(crossShaded, [ hCell ,   hIdx]).value  ==   1) {
                  hLine =  hLine + "#";
               } else {
                  QB.arrayValue(crossGrid, [ hCell ,   hIdx]).value = Math.round( QB.arrayValue(crossSol, [ hCell ,   hIdx]).value );
                  QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
                  hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossSol, [ hCell ,   hIdx]).value))));
               }
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   7) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  nonoSize))  +  1 );
         hLine = "";
         var ___v5014490 = 0; ___l2522573: for ( hCell=  1; (1 > 0) ? ( hCell <=  nonoSize) : ( hCell >=  nonoSize);  hCell+=1) { if (QB.halted()) { return; } ___v5014490++;   if (___v5014490 % 100 == 0) { await QB.autoLimit(); }
            if ( hPickRow) {
               QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
               if (QB.arrayValue(otherSol, [ hIdx ,   hCell]).value  ==   1) {
                  QB.arrayValue(otherGrid, [ hIdx ,   hCell]).value = Math.round(  1 );
                  hLine =  hLine + "#";
               } else {
                  QB.arrayValue(otherGrid, [ hIdx ,   hCell]).value = Math.round(  2 );
                  hLine =  hLine + "X";
               }
            } else {
               QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
               if (QB.arrayValue(otherSol, [ hCell ,   hIdx]).value  ==   1) {
                  QB.arrayValue(otherGrid, [ hCell ,   hIdx]).value = Math.round(  1 );
                  hLine =  hLine + "#";
               } else {
                  QB.arrayValue(otherGrid, [ hCell ,   hIdx]).value = Math.round(  2 );
                  hLine =  hLine + "X";
               }
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   8) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
         hLine = "";
         var ___v1985645 = 0; ___l6009808: for ( hCell=  1; (1 > 0) ? ( hCell <=  3) : ( hCell >=  3);  hCell+=1) { if (QB.halted()) { return; } ___v1985645++;   if (___v1985645 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            if ( hPickRow) {
               QB.arrayValue(magicGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(magicSol, [ hIdx ,   hCell]).value );
               QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicSol, [ hIdx ,   hCell]).value))));
            } else {
               QB.arrayValue(magicGrid, [ hCell ,   hIdx]).value = Math.round( QB.arrayValue(magicSol, [ hCell ,   hIdx]).value );
               QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicSol, [ hCell ,   hIdx]).value))));
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   9) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
         hLine = "";
         var ___v7267548 = 0; ___l4047758: for ( hCell=  1; (1 > 0) ? ( hCell <=  4) : ( hCell >=  4);  hCell+=1) { if (QB.halted()) { return; } ___v7267548++;   if (___v7267548 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            if ( hPickRow) {
               QB.arrayValue(futoGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(futoSol, [ hIdx ,   hCell]).value );
               QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(futoSol, [ hIdx ,   hCell]).value))));
            } else {
               QB.arrayValue(futoGrid, [ hCell ,   hIdx]).value = Math.round( QB.arrayValue(futoSol, [ hCell ,   hIdx]).value );
               QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(futoSol, [ hCell ,   hIdx]).value))));
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   10) {
         hintStage = Math.round(  hintStage +  1 );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
         hLine = "";
         var ___v2678206 = 0; ___l1264794: for ( hCell=  1; (1 > 0) ? ( hCell <=  hIdx) : ( hCell >=  hIdx);  hCell+=1) { if (QB.halted()) { return; } ___v2678206++;   if (___v2678206 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            QB.arrayValue(pyrGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(pyrSol, [ hIdx ,   hCell]).value );
            QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
            hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(pyrSol, [ hIdx ,   hCell]).value))));
         } 
         statusMsg = "Row "  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
      } else if ( appMode ==   11) {
         hintStage = Math.round(  hintStage +  1 );
         var remVal = 0;  /* LONG */ var dTry = 0;  /* INTEGER */ var curP = 0;  /* LONG */ 
         curP = Math.round(  1 );
         var ___v7235945 = 0; ___l5097517: for ( hCell=  1; (1 > 0) ? ( hCell <=  primeCount) : ( hCell >=  primeCount);  hCell+=1) { if (QB.halted()) { return; } ___v7235945++;   if (___v7235945 % 100 == 0) { await QB.autoLimit(); }
            curP = Math.round(  curP * QB.arrayValue(primeFactors, [ hCell]).value );
         } 
         if (( primeTarget %  curP)  ==   0 &  curP < primeTarget) {
            remVal = Math.round(   QB.func_Fix(QB.func_Cint(primeTarget ) / QB.func_Cint(   curP)) );
         } else {
            await sub_ClearPrimeInputs();
            remVal = Math.round(  primeTarget );
         }
         var ___v6011949 = 0; ___l4506574: for ( dTry=  2; (1 > 0) ? ( dTry <=  23) : ( dTry >=  23);  dTry+=1) { if (QB.halted()) { return; } ___v6011949++;   if (___v6011949 % 100 == 0) { await QB.autoLimit(); }
            if (( remVal %  dTry)  ==   0) {
               if ( primeCount < 12) {
                  primeCount = Math.round(  primeCount +  1 );
                  QB.arrayValue(primeFactors, [ primeCount]).value = Math.round(  dTry );
               }
               statusMsg = "Added prime factor: "  + (QB.func__Trim( (QB.func_Str(  dTry))));
               break ___l4506574;
            }
         } 
      } else if ( appMode ==   12) {
         statusMsg = "REVEAL: #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " = "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeList, [ p250Index]).value))));
         p250Streak = Math.round(  0 );
         p250Input = "";
         if ( p250Index < 250) {
            p250Index = Math.round(  p250Index +  1 );
         }
         await sub_QueueTone(  520,    45);
      } else if ( appMode ==   13) {
         statusMsg = "HINT: "  +  bBombLabel + " = "  + (QB.func__Trim( (QB.func_Str(  bBombAnswer))));
         await sub_QueueTone(  520,    45);
      } else {
         if ( hintStage ==   0) {
            hintStage = Math.round(  1 );
            statusMsg = "Step 1: "  + (await func_ExtractFirstStep(  hintText))  + " (HINT=all)";
         } else {
            hintStage = Math.round(  2 );
            statusMsg = "FULL: "  +  hintText;
         }
      }
      } } else if (___v9097149 == "POOL") {___v8419043: { 
      if ( roundSolved ==   1) {
         return;
      }
      idx = Math.round( (QB.func_Val(  prm)) );
      if ( idx >=  1 &  idx <=  poolCount) {
         if (QB.arrayValue(poolUsed, [ idx]).value  ==   0 &  exprLen < 20) {
            if ( exprLen > 0) {
               if (QB.arrayValue(exprTokKind, [ exprLen]).value  ==   1 | QB.arrayValue(exprTokens, [ exprLen]).value  ==  ")" ) {
                  statusIsError = Math.round(  1 );
                  statusMsg = "Tap an operator before next number.";
                  await sub_QueueTone(  220,    90);
                  return;
               }
            }
            QB.arrayValue(poolUsed, [ idx]).value = Math.round(  1 );
            exprLen = Math.round(  exprLen +  1 );
            QB.arrayValue(exprTokens, [ exprLen]).value = (QB.func__Trim( (QB.func_Str( QB.arrayValue(poolNums, [ idx]).value))));
            QB.arrayValue(exprTokKind, [ exprLen]).value = Math.round(  1 );
            QB.arrayValue(exprTokPool, [ exprLen]).value = Math.round(  idx );
            statusIsError = Math.round(  0 );
            await sub_RebuildExprString();
            await sub_QueueTone(  680,    35);
         }
      }
      } } else if (___v9097149 == "OP") {___v9803106: { 
      if ( roundSolved ==   1) {
         return;
      }
      if ( exprLen < 20) {
         if ( prm ==  "(" ) {
            if ( exprLen > 0) {
               if (QB.arrayValue(exprTokKind, [ exprLen]).value  ==   1 | QB.arrayValue(exprTokens, [ exprLen]).value  ==  ")" ) {
                  statusIsError = Math.round(  1 );
                  statusMsg = "Add an operator before '('.";
                  await sub_QueueTone(  220,    90);
                  return;
               }
            }
         } else if ( prm ==  ")" ) {
            openParens = Math.round(  0 );
            var ___v2187679 = 0; ___l1709879: for ( k=  1; (1 > 0) ? ( k <=  exprLen) : ( k >=  exprLen);  k+=1) { if (QB.halted()) { return; } ___v2187679++;   if (___v2187679 % 100 == 0) { await QB.autoLimit(); }
               if (QB.arrayValue(exprTokens, [ k]).value  ==  "(" ) {
                  openParens = Math.round(  openParens +  1 );
               }
               if (QB.arrayValue(exprTokens, [ k]).value  ==  ")" ) {
                  openParens = Math.round(  openParens -  1 );
               }
            } 
            if ( openParens <=  0 |  exprLen ==   0) {
               statusIsError = Math.round(  1 );
               statusMsg = "No open '(' to close.";
               await sub_QueueTone(  220,    90);
               return;
            }
            if (QB.arrayValue(exprTokKind, [ exprLen]).value  !=   1 & QB.arrayValue(exprTokens, [ exprLen]).value  !=  ")" ) {
               statusIsError = Math.round(  1 );
               statusMsg = "Close ')' after a number.";
               await sub_QueueTone(  220,    90);
               return;
            }
         } else {
            if ( exprLen ==   0) {
               statusIsError = Math.round(  1 );
               statusMsg = "Start with a number or '('.";
               await sub_QueueTone(  220,    90);
               return;
            }
            if (QB.arrayValue(exprTokKind, [ exprLen]).value  !=   1 & QB.arrayValue(exprTokens, [ exprLen]).value  !=  ")" ) {
               statusIsError = Math.round(  1 );
               statusMsg = "Cannot stack operators.";
               await sub_QueueTone(  220,    90);
               return;
            }
         }
         exprLen = Math.round(  exprLen +  1 );
         QB.arrayValue(exprTokens, [ exprLen]).value =  prm;
         QB.arrayValue(exprTokKind, [ exprLen]).value = Math.round(  2 );
         QB.arrayValue(exprTokPool, [ exprLen]).value = Math.round(  0 );
         statusIsError = Math.round(  0 );
         await sub_RebuildExprString();
         await sub_QueueTone(  580,    35);
      }
      } } else if (___v9097149 == "BKSP") {___v9034919: { 
      if ( roundSolved ==   1) {
         return;
      }
      if ( exprLen > 0) {
         if (QB.arrayValue(exprTokKind, [ exprLen]).value  ==   1) {
            QB.arrayValue(poolUsed, [QB.arrayValue(exprTokPool, [ exprLen]).value]).value = Math.round(  0 );
         }
         exprLen = Math.round(  exprLen -  1 );
         await sub_RebuildExprString();
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v9097149 == "CLR") {___v3026279: { 
      if ( roundSolved ==   1) {
         return;
      }
      await sub_ClearExpression();
      await sub_QueueTone(  340,    45);
      } } else if (___v9097149 == "CHECK") {___v9327956: { 
      if ( roundSolved ==   1) {
         await sub_SetupMode(  appMode,    0);
      } else {
         await sub_CheckSynthesisAnswer();
      }
      } } else if (___v9097149 == "MKEY") {___v9970655: { 
      if ( mathlerOver ==   1) {
         return;
      }
      if ((QB.func_Len( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value))  < 6) {
         QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value  +  prm;
         await sub_QueueTone(  680,    35);
      }
      } } else if (___v9097149 == "MBKSP") {___v6274368: { 
      if ( mathlerOver ==   1) {
         return;
      }
      if ((QB.func_Len( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value))  > 0) {
         QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = (QB.func_Left( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value ,   (QB.func_Len( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value))  -  1));
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v9097149 == "MSUBMIT") {___v2042795: { 
      if ( mathlerOver ==   1) {
         await sub_SetupMode(  4,    retryOnFail);
      } else {
         await sub_SubmitMathlerGuess();
      }
      } } else if (___v9097149 == "CAGE_SEL") {___v2573817: { 
      p = Math.round( (QB.func_Val(  prm)) );
      cageSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      cageSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v9097149 == "CAGE_NUM") {___v1846840: { 
      if (QB.arrayValue(cellLocked, [ cageSelR ,   cageSelC]).value  ==   0) {
         QB.arrayValue(cageGrid, [ cageSelR ,   cageSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v9097149 == "CAGE_CLR") {___v8304505: { 
      if (QB.arrayValue(cellLocked, [ cageSelR ,   cageSelC]).value  ==   0) {
         QB.arrayValue(cageGrid, [ cageSelR ,   cageSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v9097149 == "CAGE_CHK") {___v5476311: { 
      await sub_VerifyCageSolution();
      } } else if (___v9097149 == "CROSS_SEL") {___v6201492: { 
      p = Math.round( (QB.func_Val(  prm)) );
      r = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      c = Math.round(  p %  10 );
      if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
         crossSelR = Math.round(  r );
         crossSelC = Math.round(  c );
         await sub_QueueTone(  640,    25);
      }
      } } else if (___v9097149 == "CROSS_NUM") {___v1679149: { 
      if (QB.arrayValue(crossShaded, [ crossSelR ,   crossSelC]).value  ==   0 & QB.arrayValue(cellLocked, [ crossSelR ,   crossSelC]).value  ==   0) {
         QB.arrayValue(crossGrid, [ crossSelR ,   crossSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v9097149 == "CROSS_CLR") {___v9161584: { 
      if (QB.arrayValue(crossShaded, [ crossSelR ,   crossSelC]).value  ==   0 & QB.arrayValue(cellLocked, [ crossSelR ,   crossSelC]).value  ==   0) {
         QB.arrayValue(crossGrid, [ crossSelR ,   crossSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v9097149 == "CROSS_CHK") {___v4343063: { 
      await sub_VerifyCrossSumSolution();
      } } else if (___v9097149 == "OTHER_CELL") {___v7787274: { 
      p = Math.round( (QB.func_Val(  prm)) );
      r = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   100)) );
      c = Math.round(  p %  100 );
      if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
         QB.arrayValue(otherGrid, [ r ,   c]).value = Math.round( (QB.arrayValue(otherGrid, [ r ,   c]).value  +  1)  %  3 );
         await sub_QueueTone(  660,    25);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Hint cell is locked.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v9097149 == "OTHER_CHK") {___v4863698: { 
      await sub_VerifyOtherSolution();
      } } else if (___v9097149 == "NONO_SIZE") {___v8282251: { 
      nonoSize = Math.round(  nonoSize +  1 );
      if ( nonoSize > 10) {
         nonoSize = Math.round(  5 );
      }
      await sub_InitOtherPuzzle();
      statusIsError = Math.round(  0 );
      statusMsg = "NONOGRAM "  + (QB.func__Trim( (QB.func_Str(  nonoSize))))  + "x"  + (QB.func__Trim( (QB.func_Str(  nonoSize))))  + ": match clues.";
      await sub_QueueTone(  580,    35);
      } } else if (___v9097149 == "MAGIC_SEL") {___v3458112: { 
      p = Math.round( (QB.func_Val(  prm)) );
      magicSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      magicSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v9097149 == "MAGIC_NUM") {___v3510972: { 
      if (QB.arrayValue(cellLocked, [ magicSelR ,   magicSelC]).value  ==   0) {
         QB.arrayValue(magicGrid, [ magicSelR ,   magicSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v9097149 == "MAGIC_CLR") {___v986061: { 
      if (QB.arrayValue(cellLocked, [ magicSelR ,   magicSelC]).value  ==   0) {
         QB.arrayValue(magicGrid, [ magicSelR ,   magicSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v9097149 == "MAGIC_CHK") {___v2534792: { 
      await sub_VerifyMagicSolution();
      } } else if (___v9097149 == "FUTO_SEL") {___v5341603: { 
      p = Math.round( (QB.func_Val(  prm)) );
      futoSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      futoSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v9097149 == "FUTO_NUM") {___v6437162: { 
      if (QB.arrayValue(cellLocked, [ futoSelR ,   futoSelC]).value  ==   0) {
         QB.arrayValue(futoGrid, [ futoSelR ,   futoSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v9097149 == "FUTO_CLR") {___v8977511: { 
      if (QB.arrayValue(cellLocked, [ futoSelR ,   futoSelC]).value  ==   0) {
         QB.arrayValue(futoGrid, [ futoSelR ,   futoSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v9097149 == "FUTO_CHK") {___v750384: { 
      await sub_VerifyFutoSolution();
      } } else if (___v9097149 == "PYR_SEL") {___v6625003: { 
      p = Math.round( (QB.func_Val(  prm)) );
      pyrSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      pyrSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v9097149 == "PYR_SET") {___v7296434: { 
      if (QB.arrayValue(cellLocked, [ pyrSelR ,   pyrSelC]).value  ==   0) {
         QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked brick cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v9097149 == "PYR_ADJ") {___v4771276: { 
      if (QB.arrayValue(cellLocked, [ pyrSelR ,   pyrSelC]).value  ==   0) {
         QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value = Math.round( QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value  + (QB.func_Val(  prm)) );
         if (QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value  < 0) {
            QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value = Math.round(  0 );
         }
         await sub_QueueTone(  680,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked brick cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v9097149 == "PYR_CLR") {___v754344: { 
      if (QB.arrayValue(cellLocked, [ pyrSelR ,   pyrSelC]).value  ==   0) {
         QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked brick cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v9097149 == "PYR_CHK") {___v6957361: { 
      await sub_VerifyPyramidSolution();
      } } else if (___v9097149 == "PRIME_FAC") {___v7766646: { 
      primeFactorGoal = Math.round(  primeFactorGoal +  1 );
      if ( primeFactorGoal > 6) {
         primeFactorGoal = Math.round(  3 );
      }
      await sub_InitPrimePuzzle();
      statusIsError = Math.round(  0 );
      statusMsg = "Primes: factor into "  + (QB.func__Trim( (QB.func_Str(  primeFactorGoal))))  + " primes.";
      await sub_QueueTone(  580,    35);
      } } else if (___v9097149 == "PRIME_ADD") {___v1458786: { 
      if ( primeCount < 12) {
         primeCount = Math.round(  primeCount +  1 );
         QB.arrayValue(primeFactors, [ primeCount]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  680,    35);
      }
      } } else if (___v9097149 == "PRIME_BKSP") {___v8897380: { 
      if ( primeCount > 0) {
         primeCount = Math.round(  primeCount -  1 );
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v9097149 == "PRIME_CLR") {___v411552: { 
      await sub_ClearPrimeInputs();
      await sub_QueueTone(  340,    45);
      } } else if (___v9097149 == "PRIME_CHK") {___v6254168: { 
      await sub_VerifyPrimeSolution();
      } } else if (___v9097149 == "P250_DIG") {___v1945925: { 
      if ((QB.func_Len(  p250Input))  < 4) {
         p250Input =  p250Input +  prm;
         await sub_QueueTone(  680,    35);
      }
      } } else if (___v9097149 == "P250_BKSP") {___v2086841: { 
      if ((QB.func_Len(  p250Input))  > 0) {
         p250Input = (QB.func_Left(  p250Input,   (QB.func_Len(  p250Input))  -  1));
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v9097149 == "P250_REV") {___v9390532: { 
      statusIsError = Math.round(  0 );
      statusMsg = "REVEALED: #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " = "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeList, [ p250Index]).value))));
      p250Streak = Math.round(  0 );
      p250Input = "";
      if ( p250Index < 250) {
         p250Index = Math.round(  p250Index +  1 );
      }
      await sub_QueueTone(  520,    45);
      } } else if (___v9097149 == "P250_RST") {___v6175140: { 
      await sub_InitPrime250Mode();
      statusIsError = Math.round(  0 );
      statusMsg = "Reset to Prime #1 (enter 2).";
      await sub_QueueTone(  440,    40);
      } } else if (___v9097149 == "P250_CHK") {___v4109280: { 
      await sub_VerifyPrime250Entry();
      } } else if (___v9097149 == "P250_LIST_OPEN") {___v2317967: { 
      p250ListOpen = Math.round(  1 );
      p250ListPage = Math.round(  QB.func_Fix(QB.func_Cint(( p250Index -  1)  ) / QB.func_Cint(   50)) );
      await sub_QueueTone(  600,    35);
      } } else if (___v9097149 == "P250_LIST_PREV") {___v1033581: { 
      if ( p250ListPage > 0) {
         p250ListPage = Math.round(  p250ListPage -  1 );
      }
      await sub_QueueTone(  520,    30);
      } } else if (___v9097149 == "P250_LIST_NEXT") {___v6736713: { 
      if ( p250ListPage < 4) {
         p250ListPage = Math.round(  p250ListPage +  1 );
      }
      await sub_QueueTone(  580,    30);
      } } else if (___v9097149 == "P250_LIST_CLOSE") {___v8452392: { 
      p250ListOpen = Math.round(  0 );
      await sub_QueueTone(  420,    30);
      } } else if (___v9097149 == "BMB_PAUSE") {___v3705136: { 
      bPaused = Math.round(  1 -  bPaused );
      statusIsError = Math.round(  0 );
      if ( bPaused ==   1) {
         statusMsg = "Bomber PAUSED.";
      } else {
         statusMsg = "Bomber RESUMED.";
      }
      await sub_QueueTone(  520,    35);
      } } else if (___v9097149 == "BMB_SPD_DN") {___v6122562: { 
      bBombSpeed =  bBombSpeed -  0.10;
      if ( bBombSpeed < 0.20) {
         bBombSpeed =  0.20;
      }
      statusIsError = Math.round(  0 );
      statusMsg = "Bomb speed: "  + (QB.func__Trim( (QB.func_Str( (QB.func_Int(  bBombSpeed *  100 +  0.5))))))  + "%";
      await sub_QueueTone(  460,    30);
      } } else if (___v9097149 == "BMB_SPD_UP") {___v6218308: { 
      bBombSpeed =  bBombSpeed +  0.10;
      if ( bBombSpeed > 2.40) {
         bBombSpeed =  2.40;
      }
      statusIsError = Math.round(  0 );
      statusMsg = "Bomb speed: "  + (QB.func__Trim( (QB.func_Str( (QB.func_Int(  bBombSpeed *  100 +  0.5))))))  + "%";
      await sub_QueueTone(  660,    30);
      } } else if (___v9097149 == "BMB_SPD_RST") {___v8262002: { 
      bBombSpeed =  0.55;
      statusIsError = Math.round(  0 );
      statusMsg = "Bomb speed reset to 55%.";
      await sub_QueueTone(  500,    35);
      } } else if (___v9097149 == "BMB_SUB") {___v2013120: { 
      bSubMode = Math.round(  1 -  bSubMode );
      bEditField = Math.round(  0 );
      bPaused = Math.round(  0 );
      await sub_SpawnBomberSortie();
      statusIsError = Math.round(  0 );
      if ( bSubMode ==   0) {
         statusMsg = "Product mode: A x B";
      } else {
         statusMsg = "Roots mode: "  + (QB.func__Trim( (QB.func_Str(  bRootDeg))))  + "-root";
      }
      await sub_QueueTone(  580,    35);
      } } else if (___v9097149 == "BMB_REPLAY") {___v488161: { 
      bReplayFails = Math.round(  1 -  bReplayFails );
      bPaused = Math.round(  0 );
      await sub_SpawnBomberSortie();
      await sub_QueueTone(  560,    35);
      } } else if (___v9097149 == "BMB_RNGMODE") {___v7752858: { 
      bProdRangeMode = Math.round(  1 -  bProdRangeMode );
      bEditField = Math.round(  0 );
      await sub_SpawnBomberSortie();
      await sub_QueueTone(  560,    35);
      } } else if (___v9097149 == "BMB_SEL0") {___v2264309: { 
      bEditField = Math.round(  0 );
      await sub_QueueTone(  620,    25);
      } } else if (___v9097149 == "BMB_SEL1") {___v6688330: { 
      bEditField = Math.round(  1 );
      await sub_QueueTone(  620,    25);
      } } else if (___v9097149 == "BMB_ROOT_CYC") {___v8916146: { 
      bRootDeg = Math.round(  bRootDeg +  1 );
      if ( bRootDeg > 9) {
         bRootDeg = Math.round(  2 );
      }
      await sub_EnforceBomberBounds();
      await sub_SpawnBomberSortie();
      statusIsError = Math.round(  0 );
      statusMsg = "Root: "  + (QB.func__Trim( (QB.func_Str(  bRootDeg))))  + " (min bomb "  + (QB.func__Trim( (QB.func_Str( (await func_BomberRootMin(  bRootDeg))))))  + ")";
      await sub_QueueTone(  600,    35);
      } } else if (___v9097149 == "BMB_DEC") {___v7608064: { 
      if ( bSubMode ==   0) {
         if ( bProdRangeMode ==   0) {
            if ( bEditField ==   0) {
               bMinFac = Math.round(  bMinFac -  1 );
            } else {
               bMaxFac = Math.round(  bMaxFac -  1 );
            }
         } else {
            bFixedTbl = Math.round(  bFixedTbl -  1 );
         }
      } else {
         var stepDn = 0;  /* LONG */ 
         if ( bRootMaxVal > 10000) {
            stepDn = Math.round(  2500 );
         } else if ( bRootMaxVal > 1000) {
            stepDn = Math.round(  250 );
         } else {
            stepDn = Math.round(  50 );
         }
         bRootMaxVal = Math.round(  bRootMaxVal -  stepDn );
      }
      await sub_EnforceBomberBounds();
      await sub_SpawnBomberSortie();
      await sub_QueueTone(  480,    30);
      } } else if (___v9097149 == "BMB_INC") {___v9781210: { 
      if ( bSubMode ==   0) {
         if ( bProdRangeMode ==   0) {
            if ( bEditField ==   0) {
               bMinFac = Math.round(  bMinFac +  1 );
            } else {
               bMaxFac = Math.round(  bMaxFac +  1 );
            }
         } else {
            bFixedTbl = Math.round(  bFixedTbl +  1 );
         }
      } else {
         var stepUp = 0;  /* LONG */ 
         if ( bRootMaxVal >=  10000) {
            stepUp = Math.round(  2500 );
         } else if ( bRootMaxVal >=  1000) {
            stepUp = Math.round(  250 );
         } else {
            stepUp = Math.round(  50 );
         }
         bRootMaxVal = Math.round(  bRootMaxVal +  stepUp );
      }
      await sub_EnforceBomberBounds();
      await sub_SpawnBomberSortie();
      await sub_QueueTone(  640,    30);
      } } else if (___v9097149 == "BMB_DIG") {___v5390067: { 
      if ((QB.func_Len(  bInputStr))  < 5) {
         bInputStr =  bInputStr +  prm;
         await sub_QueueTone(  784,    22);
      }
      } } else if (___v9097149 == "BMB_BKSP") {___v1553611: { 
      if ((QB.func_Len(  bInputStr))  > 0) {
         bInputStr = (QB.func_Left(  bInputStr,   (QB.func_Len(  bInputStr))  -  1));
         await sub_QueueTone(  420,    25);
      }
      } } else if (___v9097149 == "BMB_FIRE") {___v5967641: { 
      await sub_CheckBomberAnswer();
      } } else if (___v9097149 == "HELP_OPEN") {___v8386559: { 
      helpOpen = Math.round(  1 );
      helpPage = Math.round(  0 );
      await sub_BuildModeHelpLines(  appMode);
      await sub_QueueTone(  600,    35);
      } } else if (___v9097149 == "HELP_PREV") {___v1021773: { 
      if ( helpPage > 0) {
         helpPage = Math.round(  helpPage -  1 );
      }
      await sub_QueueTone(  520,    30);
      } } else if (___v9097149 == "HELP_NEXT") {___v2815229: { 
      pageSize = Math.round(  14 );
      maxPage = Math.round(  QB.func_Fix(QB.func_Cint(( helpLineCount -  1)  ) / QB.func_Cint(   pageSize)) );
      if ( helpPage < maxPage) {
         helpPage = Math.round(  helpPage +  1 );
      }
      await sub_QueueTone(  580,    30);
      } } else if (___v9097149 == "HELP_CLOSE") {___v212572: { 
      helpOpen = Math.round(  0 );
      await sub_QueueTone(  420,    30);
    }  } } 
}
async function sub_VerifyCageSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var id = 0;  /* INTEGER */ var v = 0;  /* INTEGER */ 
   var mask = 0;  /* INTEGER */ var bit = 0;  /* INTEGER */ 
   var clue = '';  /* STRING */ var opCh = '';  /* STRING */ var targetVal = 0;  /* LONG */ 
   var cellCnt = 0;  /* INTEGER */ var sumV = 0;  /* LONG */ var prodV = 0;  /* LONG */ var minV = 0;  /* INTEGER */ var maxV = 0;  /* INTEGER */ 
   var failReason = '';  /* STRING */ var ptsEarned = 0;  /* LONG */ 
   failReason = "";
   var ___v1262283 = 0; ___l4062412: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1262283++;   if (___v1262283 % 100 == 0) { await QB.autoLimit(); }
      mask = Math.round(  0 );
      var ___v702353 = 0; ___l2789501: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v702353++;   if (___v702353 % 100 == 0) { await QB.autoLimit(); }
         v = Math.round( QB.arrayValue(cageGrid, [ r ,   c]).value );
         if ( v < 1 |  v > 4) {
            failReason = "Fill all cells (1-4) first.";
            break ___l2789501;
         }
         bit = Math.round(  2 **  ( v -  1) );
         if (( mask &  bit)  !=   0) {
            failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + ".";
            break ___l2789501;
         }
         mask = Math.round(  mask |  bit );
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l4062412;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v597069 = 0; ___l3855276: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v597069++;   if (___v597069 % 100 == 0) { await QB.autoLimit(); }
         mask = Math.round(  0 );
         var ___v9056247 = 0; ___l1145006: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v9056247++;   if (___v9056247 % 100 == 0) { await QB.autoLimit(); }
            v = Math.round( QB.arrayValue(cageGrid, [ r ,   c]).value );
            bit = Math.round(  2 **  ( v -  1) );
            if (( mask &  bit)  !=   0) {
               failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + ".";
               break ___l1145006;
            }
            mask = Math.round(  mask |  bit );
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l3855276;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v4849495 = 0; ___l1032364: for ( id=  1; (1 > 0) ? ( id <=  cageCount) : ( id >=  cageCount);  id+=1) { if (QB.halted()) { return; } ___v4849495++;   if (___v4849495 % 100 == 0) { await QB.autoLimit(); }
         cellCnt = Math.round(  0 );
         sumV = Math.round(  0 );
         prodV = Math.round(  1 );
         minV = Math.round(  99 );
         maxV = Math.round(  0 );
         var ___v8934532 = 0; ___l3536652: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8934532++;   if (___v8934532 % 100 == 0) { await QB.autoLimit(); }
            var ___v8212067 = 0; ___l2737842: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v8212067++;   if (___v8212067 % 100 == 0) { await QB.autoLimit(); }
               if (QB.arrayValue(cageId, [ r ,   c]).value  ==   id) {
                  v = Math.round( QB.arrayValue(cageGrid, [ r ,   c]).value );
                  cellCnt = Math.round(  cellCnt +  1 );
                  sumV = Math.round(  sumV +  v );
                  prodV = Math.round(  prodV *  v );
                  if ( v < minV) {
                     minV = Math.round(  v );
                  }
                  if ( v > maxV) {
                     maxV = Math.round(  v );
                  }
               }
            } 
         } 
         if ( cellCnt > 0) {
            clue = (QB.func__Trim( QB.arrayValue(cageClue, [ id]).value));
            opCh = (QB.func_Left(  clue,    1));
            if ( opCh ==  "+"  |  opCh ==  "*"  |  opCh ==  "-" ) {
               targetVal = Math.round( (QB.func_Val( (QB.func_Mid(  clue,    2,    10)))) );
               if ( opCh ==  "+"  &  sumV !=   targetVal) {
                  failReason = "Cage "  +  clue + " got +"  + (QB.func__Trim( (QB.func_Str(  sumV))))  + ".";
               } else if ( opCh ==  "*"  &  prodV !=   targetVal) {
                  failReason = "Cage "  +  clue + " got *"  + (QB.func__Trim( (QB.func_Str(  prodV))))  + ".";
               } else if ( opCh ==  "-"  & ( cellCnt !=   2 | ( maxV -  minV)  !=   targetVal) ) {
                  failReason = "Cage "  +  clue + " got -"  + (QB.func__Trim( (QB.func_Str(  maxV -  minV))))  + ".";
               }
            } else {
               targetVal = Math.round( (QB.func_Val(  clue)) );
               if ( cellCnt !=   1 |  sumV !=   targetVal) {
                  failReason = "Cell "  +  clue + " got "  + (QB.func__Trim( (QB.func_Str(  sumV))))  + ".";
               }
            }
         }
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l1032364;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      if ( roundSolved ==   0) {
         roundSolved = Math.round(  1 );
         ptsEarned = Math.round(  150 - ( hintStage *  35) );
         if ( ptsEarned < 25) {
            ptsEarned = Math.round(  25 );
         }
         solvedCount = Math.round(  solvedCount +  1 );
         scoreTotal = Math.round(  scoreTotal +  ptsEarned );
         statusIsError = Math.round(  0 );
         statusMsg = "CAGE SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
         await sub_QueueWinChime();
      } else {
         statusIsError = Math.round(  0 );
         statusMsg = "Already solved! Tap NEW for next.";
      }
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg =  failReason + " (RETRY)";
      } else {
         statusMsg =  failReason + " -> NEW";
         await sub_InitCagePuzzle();
      }
   }
}
async function sub_VerifyCrossSumSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var v = 0;  /* INTEGER */ var ok = 0;  /* INTEGER */ 
   var rowSum = 0;  /* LONG */ var colSum = 0;  /* LONG */ 
   var mask = 0;  /* INTEGER */ var bit = 0;  /* INTEGER */ 
   ok = Math.round(  1 );
   var ___v9319752 = 0; ___l511924: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v9319752++;   if (___v9319752 % 100 == 0) { await QB.autoLimit(); }
      rowSum = Math.round(  0 );
      mask = Math.round(  0 );
      var ___v2777681 = 0; ___l149076: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v2777681++;   if (___v2777681 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            v = Math.round( QB.arrayValue(crossGrid, [ r ,   c]).value );
            if ( v < 1 |  v > 9) {
               ok = Math.round(  0 );
            }
            rowSum = Math.round(  rowSum +  v );
            if ( v >=  1 &  v <=  9) {
               bit = Math.round(  2 **  ( v -  1) );
               if (( mask &  bit)  !=   0) {
                  ok = Math.round(  0 );
               }
               mask = Math.round(  mask |  bit );
            }
         }
      } 
      if ( rowSum !=  QB.arrayValue(crossRowClue, [ r]).value ) {
         ok = Math.round(  0 );
      }
   } 
   var ___v297967 = 0; ___l8917135: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v297967++;   if (___v297967 % 100 == 0) { await QB.autoLimit(); }
      colSum = Math.round(  0 );
      mask = Math.round(  0 );
      var ___v570871 = 0; ___l1132889: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v570871++;   if (___v570871 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            v = Math.round( QB.arrayValue(crossGrid, [ r ,   c]).value );
            if ( v < 1 |  v > 9) {
               ok = Math.round(  0 );
            }
            colSum = Math.round(  colSum +  v );
            if ( v >=  1 &  v <=  9) {
               bit = Math.round(  2 **  ( v -  1) );
               if (( mask &  bit)  !=   0) {
                  ok = Math.round(  0 );
               }
               mask = Math.round(  mask |  bit );
            }
         }
      } 
      if ( colSum !=  QB.arrayValue(crossColClue, [ c]).value ) {
         ok = Math.round(  0 );
      }
   } 
   var ptsEarned = 0;  /* LONG */ 
   if ( ok ==   1) {
      ptsEarned = Math.round(  150 - ( hintStage *  35) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "CROSSSUM SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg = "Sums mismatch -> RETRY.";
      } else {
         statusMsg = "Sums mismatch -> NEW.";
         await sub_InitCrossSumPuzzle();
      }
   }
}
async function sub_VerifyOtherSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var ok = 0;  /* INTEGER */ var gVal = 0;  /* INTEGER */ var ptsEarned = 0;  /* LONG */ 
   ok = Math.round(  1 );
   var ___v1340001 = 0; ___l5803677: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v1340001++;   if (___v1340001 % 100 == 0) { await QB.autoLimit(); }
      var ___v8079066 = 0; ___l5401804: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v8079066++;   if (___v8079066 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(otherGrid, [ r ,   c]).value  ==   1) {
            gVal = Math.round(  1 );
         } else {
            gVal = Math.round(  0 );
         }
         if ( gVal !=  QB.arrayValue(otherSol, [ r ,   c]).value ) {
            ok = Math.round(  0 );
         }
      } 
   } 
   if ( ok ==   1) {
      ptsEarned = Math.round(  120 + ( nonoSize -  5)  *  16 - ( hintStage *  25) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = (QB.func__Trim( (QB.func_Str(  nonoSize))))  + "x"  + (QB.func__Trim( (QB.func_Str(  nonoSize))))  + " SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg = "Grid mismatch -> RETRY.";
      } else {
         statusMsg = "Grid mismatch -> NEW.";
         await sub_InitOtherPuzzle();
      }
   }
}
async function sub_ClearExpression() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   exprLen = Math.round(  0 );
   exprStr = "";
   var ___v2082697 = 0; ___l4834269: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v2082697++;   if (___v2082697 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
}
async function sub_RebuildExprString() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   exprStr = "";
   var ___v3283831 = 0; ___l2170300: for ( i=  1; (1 > 0) ? ( i <=  exprLen) : ( i >=  exprLen);  i+=1) { if (QB.halted()) { return; } ___v3283831++;   if (___v3283831 % 100 == 0) { await QB.autoLimit(); }
      if ( i > 1) {
         exprStr =  exprStr + " ";
      }
      exprStr =  exprStr + QB.arrayValue(exprTokens, [ i]).value;
   } 
}
async function sub_CheckSynthesisAnswer() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var usedCount = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var valRes = 0;  /* DOUBLE */ var errFlag = 0;  /* INTEGER */ 
   var openParens = 0;  /* INTEGER */ 
   if ( exprLen ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Build an expression first!";
      return;
   }
   usedCount = Math.round(  0 );
   var ___v5610159 = 0; ___l5189210: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v5610159++;   if (___v5610159 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(poolUsed, [ i]).value  ==   1) {
         usedCount = Math.round(  usedCount +  1 );
      }
   } 
   if ( appMode ==   1 &  usedCount < 4) {
      statusIsError = Math.round(  1 );
      statusMsg = "24 Game: use ALL 4 numbers.";
      await sub_QueueTone(  220,    120);
      return;
   }
   if ( appMode ==   3 &  usedCount < 5) {
      statusIsError = Math.round(  1 );
      statusMsg = "Krypto: use ALL 5 cards.";
      await sub_QueueTone(  220,    120);
      return;
   }
   if (QB.arrayValue(exprTokKind, [ exprLen]).value  ==   1 | QB.arrayValue(exprTokens, [ exprLen]).value  ==  ")" ) {
      openParens = Math.round(  0 );
      var ___v5192127 = 0; ___l311058: for ( i=  1; (1 > 0) ? ( i <=  exprLen) : ( i >=  exprLen);  i+=1) { if (QB.halted()) { return; } ___v5192127++;   if (___v5192127 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(exprTokens, [ i]).value  ==  "(" ) {
            openParens = Math.round(  openParens +  1 );
         }
         if (QB.arrayValue(exprTokens, [ i]).value  ==  ")" ) {
            openParens = Math.round(  openParens -  1 );
         }
      } 
      var ___v4235011 = 0; ___l2972625: while ( openParens > 0 &  exprLen < 20) { if (QB.halted()) { return; }___v4235011++;   if (___v4235011 % 100 == 0) { await QB.autoLimit(); }
         exprLen = Math.round(  exprLen +  1 );
         QB.arrayValue(exprTokens, [ exprLen]).value = ")";
         QB.arrayValue(exprTokKind, [ exprLen]).value = Math.round(  2 );
         QB.arrayValue(exprTokPool, [ exprLen]).value = Math.round(  0 );
         openParens = Math.round(  openParens -  1 );
      }
      await sub_RebuildExprString();
   }
   valRes = (await func_EvalExpression(  exprStr,    errFlag));
   if ( errFlag !=   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Invalid syntax or /0.";
      await sub_QueueTone(  200,    140);
      return;
   }
   var ptsEarned = 0;  /* LONG */ 
   if ((QB.func_Abs(  valRes -  targetNum))  < 0.0001) {
      if ( hintStage ==   0) {
         ptsEarned = Math.round(  100 );
      } else if ( hintStage ==   1) {
         ptsEarned = Math.round(  50 );
      } else {
         ptsEarned = Math.round(  25 );
      }
      roundSolved = Math.round(  1 );
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "EXACT! = "  + (QB.func__Trim( (QB.func_Str(  targetNum))))  + " (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  240,    120);
      if ( retryOnFail ==   1) {
         await sub_ClearExpression();
         statusMsg = "Got "  + (await func_FormatNum(  valRes))  + " -> RETRY.";
      } else {
         statusMsg = "Got "  + (await func_FormatNum(  valRes))  + " -> NEW.";
         await sub_SetupMode(  appMode,    0);
      }
   }
}
async function func_FormatNum(v/*DOUBLE*/) {
if (QB.halted()) { return; }; 
var FormatNum = null;
/* implicit variables: */ 
   if ((QB.func_Abs(  v - (QB.func_Int(  v +  0.5))))  < 0.0001) {
      FormatNum = (QB.func__Trim( (QB.func_Str( (QB.func_Int(  v +  0.5))))));
   } else {
      FormatNum = (QB.func__Trim( (QB.func_Str( (QB.func_Int(  v *  100 +  0.5))  /  100))));
   }
return FormatNum;
}
async function sub_SubmitMathlerGuess() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var g = '';  /* STRING */ var errFlag = 0;  /* INTEGER */ var valRes = 0;  /* DOUBLE */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ 
   var secUsed = QB.initArray([{l: 1,u: 6}], 0);  /* INTEGER */ var chG = '';  /* STRING */ var chS = '';  /* STRING */ var exacts = 0;  /* INTEGER */ 
   g = QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value;
   if ((QB.func_Len(  g))  !=   6) {
      statusIsError = Math.round(  1 );
      statusMsg = "Enter 6 characters first.";
      return;
   }
   valRes = (await func_EvalExpression(  g,    errFlag));
   if ( errFlag !=   0 | (QB.func_Abs(  valRes -  mathlerTarget))  > 0.0001) {
      statusIsError = Math.round(  1 );
      statusMsg = "Guess must equal "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))))  + "!";
      await sub_QueueTone(  220,    120);
      return;
   }
   exacts = Math.round(  0 );
   var ___v5867550 = 0; ___l1011209: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v5867550++;   if (___v5867550 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value = Math.round(  1 );
      QB.arrayValue(secUsed, [ i]).value = Math.round(  0 );
   } 
   var ___v7779639 = 0; ___l5118719: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v7779639++;   if (___v7779639 % 100 == 0) { await QB.autoLimit(); }
      chG = (QB.func_Mid(  g,    i,    1));
      chS = (QB.func_Mid(  mathlerSecret,    i,    1));
      if ( chG ==   chS) {
         QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value = Math.round(  3 );
         QB.arrayValue(secUsed, [ i]).value = Math.round(  1 );
         exacts = Math.round(  exacts +  1 );
      }
   } 
   var ___v4961590 = 0; ___l2928593: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v4961590++;   if (___v4961590 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value  ==   1) {
         chG = (QB.func_Mid(  g,    i,    1));
         var ___v4357448 = 0; ___l5798024: for ( j=  1; (1 > 0) ? ( j <=  6) : ( j >=  6);  j+=1) { if (QB.halted()) { return; } ___v4357448++;   if (___v4357448 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(secUsed, [ j]).value  ==   0 & (QB.func_Mid(  mathlerSecret,    j,    1))  ==   chG) {
               QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value = Math.round(  2 );
               QB.arrayValue(secUsed, [ j]).value = Math.round(  1 );
               break ___l5798024;
            }
         } 
      }
   } 
   var ptsEarned = 0;  /* LONG */ 
   if ( exacts ==   6) {
      ptsEarned = Math.round( ( 7 -  mathlerCurRow)  *  25 );
      if ( hintStage ==   1 |  hintStage ==   2) {
         ptsEarned = Math.round(   QB.func_Fix(QB.func_Cint(ptsEarned ) / QB.func_Cint(   2)) );
      } else if ( hintStage >=  3) {
         ptsEarned = Math.round(  10 );
      }
      mathlerOver = Math.round(  1 );
      mathlerWon = Math.round(  1 );
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "SOLVED in "  + (QB.func__Trim( (QB.func_Str(  mathlerCurRow))))  + "/6! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else if ( mathlerCurRow >=  6) {
      mathlerOver = Math.round(  1 );
      mathlerWon = Math.round(  0 );
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  180,    200);
      if ( retryOnFail ==   1) {
         statusMsg = "Missed! Tap NEW MATHLER.";
      } else {
         statusMsg = "Missed "  +  mathlerSecret + " -> NEW.";
         await sub_SetupMode(  4,    0);
      }
   } else {
      mathlerCurRow = Math.round(  mathlerCurRow +  1 );
      statusIsError = Math.round(  0 );
      statusMsg = "Try "  + (QB.func__Trim( (QB.func_Str(  mathlerCurRow))))  + "/6: Must equal "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))));
      await sub_QueueTone(  580,    50);
   }
}
async function sub_BuildModeHelpLines(m/*INTEGER*/) {
if (QB.halted()) { return; }; m = Math.round(m); 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var ___v6744878 = 0; ___l9847999: for ( i=  1; (1 > 0) ? ( i <=  60) : ( i >=  60);  i+=1) { if (QB.halted()) { return; } ___v6744878++;   if (___v6744878 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(helpLines, [ i]).value = "";
   } 
   helpLineCount = Math.round(  0 );
   ___v3654106: { var ___v5323650 =  m; 
      if (___v5323650 ==  1) {___v837419: { 
      await sub_AddHelp( "24 GAME (Mode 1) - Overview");
      await sub_AddHelp( "Make exact 24 using ALL 4 tiles once.");
      await sub_AddHelp( "Board: TARGET box, formula bar, 4");
      await sub_AddHelp( "number tiles, ops row, CHECK button.");
      await sub_AddHelp( "Operands: +, -, *, /, ( ). * and /");
      await sub_AddHelp( "run before + and - unless grouped.");
      await sub_AddHelp( "Example: 3,3,8,8 -> 8/(3-8/3) = 24.");
      await sub_AddHelp( "How to play (Pg 2)");
      await sub_AddHelp( "1. Tap tiles to spend (used dim).");
      await sub_AddHelp( "2. Tap operators/parens to build.");
      await sub_AddHelp( "3. BKSP refunds last; CLEAR resets.");
      await sub_AddHelp( "4. HINT shows a verified solution.");
      await sub_AddHelp( "5. Watch /0 or leftover tiles.");
      await sub_AddHelp( "6. CHECK ANSWER awards +100 pts.");
      await sub_AddHelp( "7. RETRY replays same pool on miss.");
      await sub_AddHelp( "8. NEW deals a fresh 24 puzzle.");
      } } else if (___v5323650 ==  2) {___v9638433: { 
      await sub_AddHelp( "COUNTDOWN (Mode 2) - Overview");
      await sub_AddHelp( "Hit 3-digit target (101-999) using");
      await sub_AddHelp( "ANY subset of 6 tiles once each.");
      await sub_AddHelp( "Board: 2 large (25-100) + 4 small");
      await sub_AddHelp( "(1-10) tiles, formula bar, CHECK.");
      await sub_AddHelp( "Operands: +, -, *, / with ( ).");
      await sub_AddHelp( "Example: (100+75)*4-(6/2) = 697.");
      await sub_AddHelp( "How to play (Pg 2)");
      await sub_AddHelp( "1. You do NOT need all 6 tiles.");
      await sub_AddHelp( "2. Aim near target with large tiles.");
      await sub_AddHelp( "3. Fine-tune with small tiles.");
      await sub_AddHelp( "4. Avoid division remainders/errors.");
      await sub_AddHelp( "5. HINT shows a build path.");
      await sub_AddHelp( "6. CHECK ANSWER awards +100 pts.");
      await sub_AddHelp( "7. FAIL:RETRY keeps same board.");
      await sub_AddHelp( "8. NEW generates a fresh target.");
      } } else if (___v5323650 ==  3) {___v1557535: { 
      await sub_AddHelp( "KRYPTO (Mode 3) - Overview");
      await sub_AddHelp( "Use ALL 5 cards (1-14) once with");
      await sub_AddHelp( "+, -, *, /, ( ) to match TARGET.");
      await sub_AddHelp( "Board: 2-row card pool, expr box,");
      await sub_AddHelp( "operator keys, BKSP/CLEAR/HINT.");
      await sub_AddHelp( "Operands: std precedence applies;");
      await sub_AddHelp( "parentheses override left-to-right.");
      await sub_AddHelp( "Example: (14/7)*5+11-2 = 19.");
      await sub_AddHelp( "How to play (Pg 2)");
      await sub_AddHelp( "1. Spend all 5 cards before check.");
      await sub_AddHelp( "2. BKSP steps back one token.");
      await sub_AddHelp( "3. Check status bar for /0 warnings.");
      await sub_AddHelp( "4. HINT gives a target-area cue.");
      await sub_AddHelp( "5. CHECK ANSWER awards +100 pts.");
      await sub_AddHelp( "6. RETRY/NEW follows top toggle.");
      } } else if (___v5323650 ==  4) {___v2708798: { 
      await sub_AddHelp( "MATHLER (Mode 4) - Overview");
      await sub_AddHelp( "Wordle-style math: find 6-char");
      await sub_AddHelp( "equation for TARGET in 6 tries.");
      await sub_AddHelp( "Board: 6x6 grid + digit/op pad.");
      await sub_AddHelp( "Operands: *, /, +, - (no spaces).");
      await sub_AddHelp( "Every guess MUST equal TARGET.");
      await sub_AddHelp( "Example: 21-6/2 = 18 (6 chars).");
      await sub_AddHelp( "Tile colors (Pg 2)");
      await sub_AddHelp( "GREEN: exact char & exact slot.");
      await sub_AddHelp( "YELLOW: in secret, wrong slot");
      await sub_AddHelp( "(duplicates counted safely).");
      await sub_AddHelp( "GRAY: not in remaining slots.");
      await sub_AddHelp( "1. Type 6 chars, tap SUBMIT GUESS.");
      await sub_AddHelp( "2. HNT reveals first 2 chars.");
      await sub_AddHelp( "3. Faster solves earn more points.");
      await sub_AddHelp( "4. NEW MATHLER starts next round.");
      } } else if (___v5323650 ==  5) {___v2904301: { 
      await sub_AddHelp( "CAGE (Mode 5) - 4x4 KenKen");
      await sub_AddHelp( "Fill 4x4 grid with 1, 2, 3, 4");
      await sub_AddHelp( "so that every row and every column");
      await sub_AddHelp( "contains each digit once, while each");
      await sub_AddHelp( "grouped cage hits its math clue.");
      await sub_AddHelp( "Clues: + sum, * product, - diff.");
      await sub_AddHelp( "1. Tap a square to select it.");
      await sub_AddHelp( "2. Tap 1-4 to fill, or CLR to blank.");
      await sub_AddHelp( "3. HINT gives opening row values.");
      await sub_AddHelp( "4. CHECK CAGE awards +150 pts.");
      await sub_AddHelp( "5. Mismatch triggers RETRY or NEW.");
      } } else if (___v5323650 ==  6) {___v8244917: { 
      await sub_AddHelp( "CROSSSUM (Mode 6) - 4x4 Kakuro");
      await sub_AddHelp( "Fill open squares with 1-9 so each");
      await sub_AddHelp( "row and column adds up to its clue.");
      await sub_AddHelp( "1. Tap an unshaded cell (.).");
      await sub_AddHelp( "2. Pick 1-9 from the 2-row keypad.");
      await sub_AddHelp( "3. CLR clears the selected cell.");
      await sub_AddHelp( "4. HINT reveals Row 1 sum.");
      await sub_AddHelp( "5. CHECK SUMS awards +150 pts.");
      await sub_AddHelp( "6. Mismatch triggers RETRY or NEW.");
      } } else if (___v5323650 ==  8) {___v3816696: { 
      await sub_AddHelp( "MAGICSQ (Mode 8) - 3x3 Magic Square");
      await sub_AddHelp( "Place all 9 numbers from the pool");
      await sub_AddHelp( "so every row, column, and both");
      await sub_AddHelp( "main diagonals equal MAGIC SUM.");
      await sub_AddHelp( "Green cells are locked givens/hints.");
      await sub_AddHelp( "1. Tap an open cell to select it.");
      await sub_AddHelp( "2. Tap a number from the pool below.");
      await sub_AddHelp( "3. CLR blanks the selected cell.");
      await sub_AddHelp( "4. HINT locks a row or column.");
      await sub_AddHelp( "5. CHECK MAGIC awards +150 pts.");
      } } else if (___v5323650 ==  9) {___v4195474: { 
      await sub_AddHelp( "FUTOSHIKI (Mode 9) - 4x4 Inequalities");
      await sub_AddHelp( "Fill grid with 1-4 once per row and");
      await sub_AddHelp( "column while obeying < > ^ v signs.");
      await sub_AddHelp( "< or > compares left vs right cell.");
      await sub_AddHelp( "^ or v points toward smaller cell.");
      await sub_AddHelp( "Green cells are locked givens/hints.");
      await sub_AddHelp( "1. Tap a cell, then tap 1-4.");
      await sub_AddHelp( "2. CHECK FUTO awards +150 pts.");
      } } else if (___v5323650 ==  10) {___v6151793: { 
      await sub_AddHelp( "PYRAMID (Mode 10) - Sum Stack");
      await sub_AddHelp( "Each brick equals the sum of the");
      await sub_AddHelp( "two bricks directly underneath it.");
      await sub_AddHelp( "Green bricks are locked givens/hints.");
      await sub_AddHelp( "1. Tap an open brick to select it.");
      await sub_AddHelp( "2. Tap 1-20 or +1/-1 to adjust.");
      await sub_AddHelp( "3. CHECK PYR awards +150 pts.");
      } } else if (___v5323650 ==  11) {___v7879881: { 
      await sub_AddHelp( "PRIMES (Mode 11) - Factorization");
      await sub_AddHelp( "Break TARGET into prime factors.");
      await sub_AddHelp( "1. Tap prime tiles (2,3,5,7,11,13)");
      await sub_AddHelp( "   to multiply toward TARGET.");
      await sub_AddHelp( "2. BKSP removes last factor.");
      await sub_AddHelp( "3. HINT reveals next prime factor.");
      await sub_AddHelp( "4. CHECK PRIMES awards +100 pts.");
      } } else if (___v5323650 ==  12) {___v9279479: { 
      await sub_AddHelp( "250PRIMES (Mode 12) - Prime Trainer");
      await sub_AddHelp( "Memorize the first 250 prime numbers");
      await sub_AddHelp( "(from #1 = 2 up to #250 = 1583).");
      await sub_AddHelp( "1. Type Prime #N using 0-9 keypad.");
      await sub_AddHelp( "2. Tap CHECK to verify & advance.");
      await sub_AddHelp( "3. Tap REVEAL anytime to see Prime #N");
      await sub_AddHelp( "   and step forward to the next prime.");
      await sub_AddHelp( "4. Tap LIST 250 to browse all 250.");
      await sub_AddHelp( "5. Tap RESET to restart at Prime #1.");
      } } else if (___v5323650 ==  13) {___v7204099: { 
      await sub_AddHelp( "BOMBER (Mode 13) - Product & Root");
      await sub_AddHelp( "Intercept falling bombs before ground");
      await sub_AddHelp( "impact by typing the exact answer.");
      await sub_AddHelp( "SUB:PROD: enter A x B product.");
      await sub_AddHelp( "  RNG toggles Min..Max vs Fixed Table.");
      await sub_AddHelp( "SUB:ROOT: enter X-th root of bomb.");
      await sub_AddHelp( "  Root:X cycles 2nd..9th root.");
      await sub_AddHelp( "Re-Play Fails?(#) drills missed items.");
      await sub_AddHelp( "Every 5 hits speeds up bomb descent.");
      } } else { ___v1434999: { 
      await sub_AddHelp( "NONOGRAM (Mode 7) - 10x10 Nonogram");
      await sub_AddHelp( "Edge clues show runs of filled (#)");
      await sub_AddHelp( "squares separated by hyphens (e.g.");
      await sub_AddHelp( "2-1 = group of 2, gap, group of 1).");
      await sub_AddHelp( "Tap cycles empty > # > X > empty.");
      await sub_AddHelp( "1. Start with largest runs.");
      await sub_AddHelp( "2. Cross-check rows & columns.");
      await sub_AddHelp( "3. CHECK GRID awards +120 pts.");
      await sub_AddHelp( "4. Mismatch triggers RETRY or NEW.");
    }  } } 
}
async function sub_AddHelp(txt/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( helpLineCount < 60) {
      helpLineCount = Math.round(  helpLineCount +  1 );
      QB.arrayValue(helpLines, [ helpLineCount]).value = (QB.func_Left(  txt,    40));
   }
}
async function sub_DrawHelpOverlay() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var pageSize = 0;  /* INTEGER */ var lineStep = 0;  /* INTEGER */ 
   var startIdx = 0;  /* INTEGER */ var endIdx = 0;  /* INTEGER */ var yPos = 0;  /* INTEGER */ 
   var totalPages = 0;  /* INTEGER */ 
   pageSize = Math.round(  22 );
   lineStep = Math.round(  20 );
   QB.sub_Line(false,  6 ,   48, false,  SCR_W -  6 ,   SCR_H -  8,   (QB.func__RGB32(  14,    18,    26)) , 'BF', undefined);
   QB.sub_Line(false,  6 ,   48, false,  SCR_W -  6 ,   SCR_H -  8,   (QB.func__RGB32(  110,    175,    235)) , 'B', undefined);
   startIdx = Math.round(  helpPage *  pageSize +  1 );
   endIdx = Math.round(  startIdx +  pageSize -  1 );
   if ( endIdx > helpLineCount) {
      endIdx = Math.round(  helpLineCount );
   }
   yPos = Math.round(  60 );
   var ___v1891805 = 0; ___l1603019: for ( i=  startIdx; (1 > 0) ? ( i <=  endIdx) : ( i >=  endIdx);  i+=1) { if (QB.halted()) { return; } ___v1891805++;   if (___v1891805 % 100 == 0) { await QB.autoLimit(); }
      if ( i ==   startIdx | (QB.func_Right( QB.arrayValue(helpLines, [ i]).value ,    5))  ==  "(Pg 2)" ) {
         QB.sub_Color( (QB.func__RGB32(  255,    224,    110)) ,   (QB.func__RGB32(  14,    18,    26)));
      } else {
         QB.sub_Color( (QB.func__RGB32(  235,    242,    250)) ,   (QB.func__RGB32(  14,    18,    26)));
      }
      QB.sub__PrintString( 16 ,   yPos,   QB.arrayValue(helpLines, [ i]).value);
      yPos = Math.round(  yPos +  lineStep );
   } 
   totalPages = Math.round(  QB.func_Fix(QB.func_Cint(( helpLineCount -  1)  ) / QB.func_Cint(   pageSize)) +  1 );
   if ( totalPages < 1) {
      totalPages = Math.round(  1 );
   }
   if ( helpPage >=  totalPages) {
      helpPage = Math.round(  totalPages -  1 );
   }
   if ( helpPage < 0) {
      helpPage = Math.round(  0 );
   }
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  14,    18,    26)));
   QB.sub__PrintString( 265 ,   550,   "Pg "  + (QB.func__Trim( (QB.func_Str(  helpPage +  1))))  + "/"  + (QB.func__Trim( (QB.func_Str(  totalPages)))));
   if ( helpPage > 0) {
      await sub_RegisterBtn(  14,    576,    92,    46,   "BACK" ,   "HELP_PREV" ,   "");
   }
   if ( endIdx < helpLineCount) {
      await sub_RegisterBtn(  114,    576,    96,    46,   "NEXT PG" ,   "HELP_NEXT" ,   "");
   }
   await sub_RegisterBtn(  236,    576,    110,    46,   "CLOSE" ,   "HELP_CLOSE" ,   "");
}
async function func_EvalExpression(src/*STRING*/,errOut/*INTEGER*/) {
if (QB.halted()) { return; }; errOut = Math.round(errOut); 
var EvalExpression = null;
/* implicit variables: */ 
   var clean = '';  /* STRING */ var i = 0;  /* INTEGER */ var c = '';  /* STRING */ var res = 0;  /* DOUBLE */ 
   clean = "";
   var ___v517223 = 0; ___l521906: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  src))) : ( i >= (QB.func_Len(  src)));  i+=1) { if (QB.halted()) { return; } ___v517223++;   if (___v517223 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  src,    i,    1));
      if ( c !=  " " ) {
         clean =  clean +  c;
      }
   } 
   evalSrc =  clean;
   evalPos = Math.round(  1 );
   evalErr = Math.round(  0 );
   if ((QB.func_Len(  evalSrc))  ==   0) {
      errOut = Math.round(  1 );
      EvalExpression =  0;
      return EvalExpression;
   }
   res = await func_ParseExpr();
   if ( evalPos <= (QB.func_Len(  evalSrc)) ) {
      evalErr = Math.round(  1 );
   }
   errOut = Math.round(  evalErr );
   EvalExpression =  res;
return EvalExpression;
}
async function func_ParseExpr() {
if (QB.halted()) { return; }; 
var ParseExpr = null;
/* implicit variables: */ 
   var leftVal = 0;  /* DOUBLE */ var rightVal = 0;  /* DOUBLE */ var op = '';  /* STRING */ 
   leftVal = await func_ParseTerm();
   var ___v3773426 = 0; ___l9749412: while ( evalPos <= (QB.func_Len(  evalSrc))  &  evalErr ==   0) { if (QB.halted()) { return; }___v3773426++;   if (___v3773426 % 100 == 0) { await QB.autoLimit(); }
      op = (QB.func_Mid(  evalSrc,    evalPos,    1));
      if ( op ==  "+"  |  op ==  "-" ) {
         evalPos = Math.round(  evalPos +  1 );
         rightVal = await func_ParseTerm();
         if ( op ==  "+" ) {
            leftVal =  leftVal +  rightVal;
         } else {
            leftVal =  leftVal -  rightVal;
         }
      } else {
         break ___l9749412;
      }
   }
   ParseExpr =  leftVal;
return ParseExpr;
}
async function func_ParseTerm() {
if (QB.halted()) { return; }; 
var ParseTerm = null;
/* implicit variables: */ 
   var leftVal = 0;  /* DOUBLE */ var rightVal = 0;  /* DOUBLE */ var op = '';  /* STRING */ 
   leftVal = await func_ParseFactor();
   var ___v8726225 = 0; ___l8414641: while ( evalPos <= (QB.func_Len(  evalSrc))  &  evalErr ==   0) { if (QB.halted()) { return; }___v8726225++;   if (___v8726225 % 100 == 0) { await QB.autoLimit(); }
      op = (QB.func_Mid(  evalSrc,    evalPos,    1));
      if ( op ==  "*"  |  op ==  "/" ) {
         evalPos = Math.round(  evalPos +  1 );
         rightVal = await func_ParseFactor();
         if ( op ==  "*" ) {
            leftVal =  leftVal *  rightVal;
         } else {
            if ((QB.func_Abs(  rightVal))  < 0.0000001) {
               evalErr = Math.round(  1 );
               ParseTerm =  0;
               return ParseTerm;
            }
            leftVal =  leftVal /  rightVal;
         }
      } else {
         break ___l8414641;
      }
   }
   ParseTerm =  leftVal;
return ParseTerm;
}
async function func_ParseFactor() {
if (QB.halted()) { return; }; 
var ParseFactor = null;
/* implicit variables: */ 
   var ch = '';  /* STRING */ var numStr = '';  /* STRING */ var v = 0;  /* DOUBLE */ 
   if ( evalPos >(QB.func_Len(  evalSrc))  |  evalErr !=   0) {
      evalErr = Math.round(  1 );
      ParseFactor =  0;
      return ParseFactor;
   }
   ch = (QB.func_Mid(  evalSrc,    evalPos,    1));
   if ( ch ==  "(" ) {
      evalPos = Math.round(  evalPos +  1 );
      v = await func_ParseExpr();
      if ( evalPos >(QB.func_Len(  evalSrc))  | (QB.func_Mid(  evalSrc,    evalPos,    1))  !=  ")" ) {
         evalErr = Math.round(  1 );
         ParseFactor =  0;
         return ParseFactor;
      }
      evalPos = Math.round(  evalPos +  1 );
      ParseFactor =  v;
   } else if ( ch >= "0"  &  ch <= "9" ) {
      numStr = "";
      var ___v9124171 = 0; ___l1960785: while ( evalPos <= (QB.func_Len(  evalSrc))) { if (QB.halted()) { return; }___v9124171++;   if (___v9124171 % 100 == 0) { await QB.autoLimit(); }
         ch = (QB.func_Mid(  evalSrc,    evalPos,    1));
         if ( ch >= "0"  &  ch <= "9" ) {
            numStr =  numStr +  ch;
            evalPos = Math.round(  evalPos +  1 );
         } else {
            break ___l1960785;
         }
      }
      ParseFactor = (QB.func_Val(  numStr));
   } else {
      evalErr = Math.round(  1 );
      ParseFactor =  0;
   }
return ParseFactor;
}
async function sub_DrawScreen() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var btnBg = 0;  /* _UNSIGNED LONG */ var tx = 0;  /* INTEGER */ 
   var statusBg = 0;  /* _UNSIGNED LONG */ var statusFg = 0;  /* _UNSIGNED LONG */ 
   var sndLbl = '';  /* STRING */ var failLbl = '';  /* STRING */ var pgLbl = '';  /* STRING */ 
   btnCount = Math.round(  0 );
   QB.sub_Cls(undefined,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub_Line(false,  0 ,   0, false,  SCR_W ,   44,   (QB.func__RGB32(  16,    48,    102)) , 'BF', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  16,    48,    102)));
   QB.sub__PrintString( 6 ,   14,   "P:"  + (QB.func__Trim( (QB.func_Str(  scoreTotal)))));
   await sub_RegisterBtn(  58,    8,    26,    28,   "?" ,   "HELP_OPEN" ,   "");
   if ( modePage ==   0) {
      pgLbl = "Pg2";
   } else if ( modePage ==   1) {
      pgLbl = "Pg3";
   } else if ( modePage ==   2) {
      pgLbl = "Pg4";
   } else {
      pgLbl = "Pg1";
   }
   await sub_RegisterBtn(  88,    8,    40,    28,    pgLbl,   "PAGE" ,   "");
   if ( retryOnFail ==   1) {
      failLbl = "FAIL:RETRY";
   } else {
      failLbl = "FAIL:NEW";
   }
   await sub_RegisterBtn(  132,    8,    78,    28,    failLbl,   "RETRY_TOGGLE" ,   "");
   if ( soundMuted ==   1) {
      sndLbl = "SND:OFF";
   } else {
      sndLbl = "SND:ON";
   }
   await sub_RegisterBtn(  214,    8,    62,    28,    sndLbl,   "SOUND" ,   "");
   await sub_RegisterBtn(  280,    8,    74,    28,   "NEW" ,   "NEW" ,   "");
   if ( modePage ==   0) {
      await sub_RegisterBtn(  8,    50,    82,    32,   "24 GAME" ,   "MODE" ,   "1");
      await sub_RegisterBtn(  95,    50,    82,    32,   "COUNTDN" ,   "MODE" ,   "2");
      await sub_RegisterBtn(  182,    50,    82,    32,   "KRYPTO" ,   "MODE" ,   "3");
      await sub_RegisterBtn(  269,    50,    83,    32,   "MATHLER" ,   "MODE" ,   "4");
   } else if ( modePage ==   1) {
      await sub_RegisterBtn(  8,    50,    82,    32,   "CAGE" ,   "MODE" ,   "5");
      await sub_RegisterBtn(  95,    50,    82,    32,   "CROSSSUM" ,   "MODE" ,   "6");
      await sub_RegisterBtn(  182,    50,    82,    32,   "NONOGRAM" ,   "MODE" ,   "7");
      await sub_RegisterBtn(  269,    50,    83,    32,   "MAGICSQ" ,   "MODE" ,   "8");
   } else if ( modePage ==   2) {
      await sub_RegisterBtn(  8,    50,    82,    32,   "FUTOSHIKI" ,   "MODE" ,   "9");
      await sub_RegisterBtn(  95,    50,    82,    32,   "PYRAMID" ,   "MODE" ,   "10");
      await sub_RegisterBtn(  182,    50,    82,    32,   "PRIMES" ,   "MODE" ,   "11");
      await sub_RegisterBtn(  269,    50,    83,    32,   "250PRIMES" ,   "MODE" ,   "12");
   } else {
      var pauseLbl = '';  /* STRING */ 
      if ( bPaused ==   1) {
         pauseLbl = "PAUSED";
      } else {
         pauseLbl = "PAUSE";
      }
      await sub_RegisterBtn(  8,    50,    96,    32,    pauseLbl,   "BMB_PAUSE" ,   "");
      await sub_RegisterBtn(  110,    50,    52,    32,   "SPD-" ,   "BMB_SPD_DN" ,   "");
      await sub_RegisterBtn(  166,    50,    128,    32,   "SPEED: "  + (QB.func__Trim( (QB.func_Str( (QB.func_Int(  bBombSpeed *  100 +  0.5))))))  + "%" ,   "BMB_SPD_RST" ,   "");
      await sub_RegisterBtn(  298,    50,    54,    32,   "SPD+" ,   "BMB_SPD_UP" ,   "");
   }
   if ( statusIsError ==   1) {
      statusBg = Math.round( (QB.func__RGB32(  138,    36,    36)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    240,    240)) );
   } else {
      statusBg = Math.round( (QB.func__RGB32(  30,    36,    48)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    218,    110)) );
   }
   QB.sub_Line(false,  8 ,   88, false,  SCR_W -  8 ,   114,    statusBg, 'BF', undefined);
   QB.sub_Line(false,  8 ,   88, false,  SCR_W -  8 ,   114,   (QB.func__RGB32(  72,    88,    112)) , 'B', undefined);
   QB.sub_Color(  statusFg,    statusBg);
   QB.sub__PrintString( 14 ,   94,   (QB.func_Left(  statusMsg,    41)));
   ___v110466: { var ___v8907817 =  appMode; 
      if (___v8907817 ==  1 || ___v8907817 ==    2 || ___v8907817 ==    3) {___v1716751: { 
      await sub_DrawSynthesisUI();
      } } else if (___v8907817 ==  4) {___v630196: { 
      await sub_DrawMathlerUI();
      } } else if (___v8907817 ==  5) {___v4567962: { 
      await sub_DrawCageUI();
      } } else if (___v8907817 ==  6) {___v5095363: { 
      await sub_DrawCrossSumUI();
      } } else if (___v8907817 ==  7) {___v3366067: { 
      await sub_DrawOtherUI();
      } } else if (___v8907817 ==  8) {___v8370239: { 
      await sub_DrawMagicUI();
      } } else if (___v8907817 ==  9) {___v5783871: { 
      await sub_DrawFutoUI();
      } } else if (___v8907817 ==  10) {___v639532: { 
      await sub_DrawPyramidUI();
      } } else if (___v8907817 ==  11) {___v1657876: { 
      await sub_DrawPrimeUI();
      } } else if (___v8907817 ==  12) {___v1221861: { 
      await sub_DrawPrime250UI();
      } } else if (___v8907817 ==  13) {___v6547852: { 
      await sub_DrawBomberUI();
    }  } } 
   var ___v3772966 = 0; ___l2891045: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v3772966++;   if (___v3772966 % 100 == 0) { await QB.autoLimit(); }
      btnBg = Math.round( (await func_GetBtnColor( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param)) );
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    148,    170)) , 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
      tx = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
      QB.sub__PrintString( tx ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   QB.arrayValue(btns, [ i]).value .label);
   } 
   if ( helpOpen ==   1) {
      var helpBtnStart = 0;  /* INTEGER */ 
      helpBtnStart = Math.round(  btnCount +  1 );
      await sub_DrawHelpOverlay();
      var ___v2736982 = 0; ___l767704: for ( i=  helpBtnStart; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v2736982++;   if (___v2736982 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(btns, [ i]).value .action ==  "HELP_CLOSE" ) {
            btnBg = Math.round( (QB.func__RGB32(  148,    54,    54)) );
         } else {
            btnBg = Math.round( (QB.func__RGB32(  50,    98,    152)) );
         }
         QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
         QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    148,    170)) , 'B', undefined);
         QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
         tx = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
         QB.sub__PrintString( tx ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   QB.arrayValue(btns, [ i]).value .label);
      } 
   }
   if ( p250ListOpen ==   1) {
      var pListBtnStart = 0;  /* INTEGER */ 
      pListBtnStart = Math.round(  btnCount +  1 );
      await sub_DrawPrime250Overlay();
      var ___v3855013 = 0; ___l2343676: for ( i=  pListBtnStart; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v3855013++;   if (___v3855013 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(btns, [ i]).value .action ==  "P250_LIST_CLOSE" ) {
            btnBg = Math.round( (QB.func__RGB32(  148,    54,    54)) );
         } else {
            btnBg = Math.round( (QB.func__RGB32(  50,    98,    152)) );
         }
         QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
         QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    148,    170)) , 'B', undefined);
         QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
         tx = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
         QB.sub__PrintString( tx ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   QB.arrayValue(btns, [ i]).value .label);
      } 
   }
}
async function sub_DrawCageUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ var id = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var codeStr = '';  /* STRING */ 
   sz = Math.round(  66 );
   var ___v2894350 = 0; ___l7701739: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2894350++;   if (___v2894350 % 100 == 0) { await QB.autoLimit(); }
      var ___v41835 = 0; ___l1493154: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v41835++;   if (___v41835 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  44 + ( c -  1)  * ( sz +  2) );
         gy = Math.round(  128 + ( r -  1)  * ( sz +  2) );
         id = Math.round( QB.arrayValue(cageId, [ r ,   c]).value );
         if (QB.arrayValue(cageGrid, [ r ,   c]).value  ==   0) {
            lbl = QB.arrayValue(cageClue, [ id]).value;
         } else {
            lbl = QB.arrayValue(cageClue, [ id]).value  + " "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(cageGrid, [ r ,   c]).value))));
         }
         codeStr = (QB.func__Trim( (QB.func_Str(  r *  10 +  c))));
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    lbl,   "CAGE_SEL" ,    codeStr);
      } 
   } 
   await sub_RegisterBtn(  8,    424,    62,    48,   "1" ,   "CAGE_NUM" ,   "1");
   await sub_RegisterBtn(  76,    424,    62,    48,   "2" ,   "CAGE_NUM" ,   "2");
   await sub_RegisterBtn(  144,    424,    62,    48,   "3" ,   "CAGE_NUM" ,   "3");
   await sub_RegisterBtn(  212,    424,    62,    48,   "4" ,   "CAGE_NUM" ,   "4");
   await sub_RegisterBtn(  280,    424,    72,    48,   "CLR" ,   "CAGE_CLR" ,   "");
   await sub_RegisterBtn(  8,    486,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    486,    226,    48,   "CHECK CAGE" ,   "CAGE_CHK" ,   "");
}
async function sub_DrawCrossSumUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var colHdr = '';  /* STRING */ 
   colHdr = "  ";
   var ___v1510313 = 0; ___l735513: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v1510313++;   if (___v1510313 % 100 == 0) { await QB.autoLimit(); }
      colHdr =  colHdr + "  "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossColClue, [ c]).value))))  + "   ";
   } 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 12 ,   122,    colHdr);
   sz = Math.round(  56 );
   var ___v3996639 = 0; ___l4993408: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v3996639++;   if (___v3996639 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  144 + ( r -  1)  * ( sz +  4) );
      var ___v4803744 = 0; ___l8004402: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4803744++;   if (___v4803744 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  16 + ( c -  1)  * ( sz +  4) );
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   1) {
            QB.sub_Line(false,  gx ,   gy, false,  gx +  sz ,   gy +  sz,   (QB.func__RGB32(  40,    46,    58)) , 'BF', undefined);
            QB.sub_Line(false,  gx ,   gy, false,  gx +  sz ,   gy +  sz,   (QB.func__RGB32(  90,    102,    122)) , 'B', undefined);
         } else {
            if (QB.arrayValue(crossGrid, [ r ,   c]).value  ==   0) {
               lbl = ".";
            } else {
               lbl = (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossGrid, [ r ,   c]).value))));
            }
            await sub_RegisterBtn(  gx,    gy,    sz,    sz,    lbl,   "CROSS_SEL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
         }
      } 
      QB.sub_Color( (QB.func__RGB32(  255,    220,    110)) ,   (QB.func__RGB32(  18,    22,    30)));
      QB.sub__PrintString( 276 ,   gy +  20,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossRowClue, [ r]).value)))));
   } 
   var k = 0;  /* INTEGER */ 
   var ___v2939274 = 0; ___l2312822: for ( k=  1; (1 > 0) ? ( k <=  5) : ( k >=  5);  k+=1) { if (QB.halted()) { return; } ___v2939274++;   if (___v2939274 % 100 == 0) { await QB.autoLimit(); }
      await sub_RegisterBtn(  8 + ( k -  1)  *  68,    412,    62,    42,   (QB.func__Trim( (QB.func_Str(  k)))) ,   "CROSS_NUM" ,   (QB.func__Trim( (QB.func_Str(  k)))));
      await sub_RegisterBtn(  8 + ( k -  1)  *  68,    460,    62,    42,   (QB.func__Trim( (QB.func_Str(  k +  4)))) ,   "CROSS_NUM" ,   (QB.func__Trim( (QB.func_Str(  k +  4)))));
   } 
   await sub_RegisterBtn(  8,    512,    100,    46,   "CLR" ,   "CROSS_CLR" ,   "");
   await sub_RegisterBtn(  114,    512,    100,    46,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  220,    512,    132,    46,   "CHECK SUMS" ,   "CROSS_CHK" ,   "");
}
async function sub_DrawOtherUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ var ch = '';  /* STRING */ 
   var k = 0;  /* INTEGER */ var startP = 0;  /* INTEGER */ var dashP = 0;  /* INTEGER */ 
   var parts = QB.initArray([{l: 1,u: 5}], '');  /* STRING */ var partCnt = 0;  /* INTEGER */ 
   var sizeLbl = '';  /* STRING */ 
   sz = Math.round(   QB.func_Fix(QB.func_Cint(270 ) / QB.func_Cint(   nonoSize)) );
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   var ___v9003280 = 0; ___l973860: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v9003280++;   if (___v9003280 % 100 == 0) { await QB.autoLimit(); }
      gx = Math.round(  72 + ( c -  1)  * ( sz +  1) );
      partCnt = Math.round(  0 );
      startP = Math.round(  1 );
      var ___v4177479 = 0; ___l2890484: do { if (QB.halted()) { return; }___v4177479++;   if (___v4177479 % 100 == 0) { await QB.autoLimit(); }
         dashP = Math.round( (QB.func_InStr(  startP,   QB.arrayValue(otherColClue, [ c]).value ,   "-")) );
         partCnt = Math.round(  partCnt +  1 );
         if ( dashP > 0) {
            QB.arrayValue(parts, [ partCnt]).value = (QB.func_Mid( QB.arrayValue(otherColClue, [ c]).value ,    startP,    dashP -  startP));
            startP = Math.round(  dashP +  1 );
         } else {
            QB.arrayValue(parts, [ partCnt]).value = (QB.func_Mid( QB.arrayValue(otherColClue, [ c]).value ,    startP));
            break ___l2890484;
         }
      } while (( partCnt < 5))
      var ___v1128574 = 0; ___l845670: for ( k=  1; (1 > 0) ? ( k <=  partCnt) : ( k >=  partCnt);  k+=1) { if (QB.halted()) { return; } ___v1128574++;   if (___v1128574 % 100 == 0) { await QB.autoLimit(); }
         gy = Math.round(  192 - ( partCnt -  k +  1)  *  14 );
         QB.sub__PrintString( gx + (  QB.func_Fix(QB.func_Cint(sz ) / QB.func_Cint(   2)))  -  4 - ((QB.func_Len( QB.arrayValue(parts, [ k]).value))  -  1)  *  4 ,   gy,   QB.arrayValue(parts, [ k]).value);
      } 
   } 
   var ___v2138135 = 0; ___l3792434: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v2138135++;   if (___v2138135 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  196 + ( r -  1)  * ( sz +  1) );
      QB.sub_Color( (QB.func__RGB32(  255,    220,    110)) ,   (QB.func__RGB32(  18,    22,    30)));
      QB.sub__PrintString( 68 - (QB.func_Len( QB.arrayValue(otherRowClue, [ r]).value))  *  8 ,   gy +  QB.func_Fix(QB.func_Cint(( sz -  16)  ) / QB.func_Cint(   2)),   QB.arrayValue(otherRowClue, [ r]).value);
      var ___v2271546 = 0; ___l7464191: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v2271546++;   if (___v2271546 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  72 + ( c -  1)  * ( sz +  1) );
         ___v7898511: { var ___v9867914 = QB.arrayValue(otherGrid, [ r ,   c]).value; 
            if (___v9867914 ==  1) {___v722612: { 
            ch = "#";
            } } else if (___v9867914 ==  2) {___v3377629: { 
            ch = "X";
            } } else { ___v6405621: { 
            ch = "";
          }  } } 
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    ch,   "OTHER_CELL" ,   (QB.func__Trim( (QB.func_Str(  r *  100 +  c)))));
      } 
   } 
   sizeLbl = (QB.func__Trim( (QB.func_Str(  nonoSize))))  + "x"  + (QB.func__Trim( (QB.func_Str(  nonoSize))));
   await sub_RegisterBtn(  8,    520,    86,    48,    sizeLbl,   "NONO_SIZE" ,   "");
   await sub_RegisterBtn(  100,    520,    86,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  192,    520,    160,    48,   "CHECK GRID" ,   "OTHER_CHK" ,   "");
}
async function sub_DrawSynthesisUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var cols = 0;  /* INTEGER */ var bw = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ var bx = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ var submitLbl = '';  /* STRING */ 
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   178,   (QB.func__RGB32(  26,    36,    52)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   178,   (QB.func__RGB32(  82,    165,    230)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   130,   "TARGET:");
   QB.sub_Color( (QB.func__RGB32(  255,    230,    110)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 150 ,   142,   (QB.func__Trim( (QB.func_Str(  targetNum)))));
   QB.sub_Line(false,  8 ,   186, false,  SCR_W -  8 ,   240,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   186, false,  SCR_W -  8 ,   240,   (QB.func__RGB32(  82,    200,    128)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  34,    42,    56)));
   if ((QB.func_Len(  exprStr))  ==   0) {
      QB.sub__PrintString( 18 ,   205,   "Tap numbers & operators below...");
   } else {
      QB.sub__PrintString( 18 ,   205,   (QB.func_Left(  exprStr,    40)));
   }
   gap = Math.round(  8 );
   if ( poolCount <=  4) {
      cols = Math.round(  poolCount );
      bw = Math.round(  QB.func_Fix(QB.func_Cint(( 344 - ( cols -  1)  *  gap)  ) / QB.func_Cint(   cols)) );
      var ___v4469200 = 0; ___l1217520: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v4469200++;   if (___v4469200 % 100 == 0) { await QB.autoLimit(); }
         bx = Math.round(  8 + ( i -  1)  * ( bw +  gap) );
         await sub_RegisterBtn(  bx,    256,    bw,    58,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(poolNums, [ i]).value)))) ,   "POOL" ,   (QB.func__Trim( (QB.func_Str(  i)))));
      } 
   } else {
      cols = Math.round(  3 );
      bw = Math.round(  QB.func_Fix(QB.func_Cint(( 344 - ( cols -  1)  *  gap)  ) / QB.func_Cint(   cols)) );
      var ___v4289954 = 0; ___l3527024: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v4289954++;   if (___v4289954 % 100 == 0) { await QB.autoLimit(); }
         if ( i <=  3) {
            bx = Math.round(  8 + ( i -  1)  * ( bw +  gap) );
            by = Math.round(  250 );
         } else {
            bx = Math.round(  8 + ( i -  4)  * ( bw +  gap) );
            by = Math.round(  314 );
         }
         await sub_RegisterBtn(  bx,    by,    bw,    54,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(poolNums, [ i]).value)))) ,   "POOL" ,   (QB.func__Trim( (QB.func_Str(  i)))));
      } 
   }
   by = Math.round(  382 );
   bw = Math.round(  53 );
   gap = Math.round(  5 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    52,   "+" ,   "OP" ,   "+");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    52,   "-" ,   "OP" ,   "-");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    52,   "*" ,   "OP" ,   "*");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    52,   "/" ,   "OP" ,   "/");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    52,   "(" ,   "OP" ,   "(");
   await sub_RegisterBtn(  8 +  5 * ( bw +  gap) ,    by,    bw,    52,   ")" ,   "OP" ,   ")");
   await sub_RegisterBtn(  8,    446,    110,    48,   "BKSP" ,   "BKSP" ,   "");
   await sub_RegisterBtn(  125,    446,    110,    48,   "CLEAR" ,   "CLR" ,   "");
   await sub_RegisterBtn(  242,    446,    110,    48,   "HINT" ,   "HINT" ,   "");
   if ( roundSolved ==   1) {
      submitLbl = "NEXT PUZZLE";
   } else {
      submitLbl = "CHECK ANSWER";
   }
   await sub_RegisterBtn(  8,    506,    344,    58,    submitLbl,   "CHECK" ,   "");
   QB.sub_Color( (QB.func__RGB32(  140,    160,    185)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 12 ,   586,   "Solved: "  + (QB.func__Trim( (QB.func_Str(  solvedCount))))  + "  |  Gen: ON-THE-FLY");
}
async function sub_DrawMathlerUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var cellW = 0;  /* INTEGER */ var cellH = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ 
   var cellBg = 0;  /* _UNSIGNED LONG */ var ch = '';  /* STRING */ var submitLbl = '';  /* STRING */ 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 12 ,   122,   "Find hidden 6-char equation = "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget)))));
   cellW = Math.round(  48 );
   cellH = Math.round(  42 );
   gap = Math.round(  6 );
   var ___v2913550 = 0; ___l5066962: for ( r=  1; (1 > 0) ? ( r <=  6) : ( r >=  6);  r+=1) { if (QB.halted()) { return; } ___v2913550++;   if (___v2913550 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  144 + ( r -  1)  * ( cellH +  gap) );
      var ___v7657266 = 0; ___l715948: for ( c=  1; (1 > 0) ? ( c <=  6) : ( c >=  6);  c+=1) { if (QB.halted()) { return; } ___v7657266++;   if (___v7657266 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  21 + ( c -  1)  * ( cellW +  gap) );
         ___v9532834: { var ___v2662780 = QB.arrayValue(mathlerMarks, [ r ,   c]).value; 
            if (___v2662780 ==  3) {___v5137880: { 
            cellBg = Math.round( (QB.func__RGB32(  46,    138,    72)) );
            } } else if (___v2662780 ==  2) {___v4052112: { 
            cellBg = Math.round( (QB.func__RGB32(  184,    146,    36)) );
            } } else if (___v2662780 ==  1) {___v6996307: { 
            cellBg = Math.round( (QB.func__RGB32(  62,    68,    80)) );
            } } else { ___v8478054: { 
            cellBg = Math.round( (QB.func__RGB32(  28,    34,    46)) );
          }  } } 
         QB.sub_Line(false,  gx ,   gy, false,  gx +  cellW ,   gy +  cellH,    cellBg, 'BF', undefined);
         if ( r ==   mathlerCurRow &  mathlerOver ==   0) {
            QB.sub_Line(false,  gx ,   gy, false,  gx +  cellW ,   gy +  cellH,   (QB.func__RGB32(  130,    175,    225)) , 'B', undefined);
         } else {
            QB.sub_Line(false,  gx ,   gy, false,  gx +  cellW ,   gy +  cellH,   (QB.func__RGB32(  82,    95,    118)) , 'B', undefined);
         }
         if ( c <= (QB.func_Len( QB.arrayValue(mathlerGuesses, [ r]).value)) ) {
            ch = (QB.func_Mid( QB.arrayValue(mathlerGuesses, [ r]).value ,    c,    1));
            QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    cellBg);
            QB.sub__PrintString( gx +  20 ,   gy +  13,    ch);
         }
      } 
   } 
   var bw = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ 
   bw = Math.round(  64 );
   gap = Math.round(  6 );
   by = Math.round(  440 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    42,   "1" ,   "MKEY" ,   "1");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    42,   "2" ,   "MKEY" ,   "2");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    42,   "3" ,   "MKEY" ,   "3");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    42,   "4" ,   "MKEY" ,   "4");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    42,   "5" ,   "MKEY" ,   "5");
   by = Math.round(  488 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    42,   "6" ,   "MKEY" ,   "6");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    42,   "7" ,   "MKEY" ,   "7");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    42,   "8" ,   "MKEY" ,   "8");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    42,   "9" ,   "MKEY" ,   "9");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    42,   "0" ,   "MKEY" ,   "0");
   by = Math.round(  536 );
   bw = Math.round(  53 );
   gap = Math.round(  5 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    42,   "+" ,   "MKEY" ,   "+");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    42,   "-" ,   "MKEY" ,   "-");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    42,   "*" ,   "MKEY" ,   "*");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    42,   "/" ,   "MKEY" ,   "/");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    42,   "DEL" ,   "MBKSP" ,   "");
   await sub_RegisterBtn(  8 +  5 * ( bw +  gap) ,    by,    bw,    42,   "HNT" ,   "HINT" ,   "");
   if ( mathlerOver ==   1) {
      submitLbl = "NEW MATHLER";
   } else {
      submitLbl = "SUBMIT GUESS";
   }
   await sub_RegisterBtn(  8,    586,    344,    44,    submitLbl,   "MSUBMIT" ,   "");
}
async function sub_InitMagicPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var baseSq = QB.initArray([{l: 1,u: 3},{l: 1,u: 3}], 0);  /* INTEGER */ 
   var tmpSq = QB.initArray([{l: 1,u: 3},{l: 1,u: 3}], 0);  /* INTEGER */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var rot = 0;  /* INTEGER */ var flipH = 0;  /* INTEGER */ 
   var startVal = 0;  /* INTEGER */ var stepVal = 0;  /* INTEGER */ var idx = 0;  /* INTEGER */ 
   var rPick = 0;  /* INTEGER */ var cPick = 0;  /* INTEGER */ var givenCnt = 0;  /* INTEGER */ 
   hintStage = Math.round(  0 );
   QB.arrayValue(baseSq, [ 1 ,   1]).value = Math.round(  7 );
   QB.arrayValue(baseSq, [ 1 ,   2]).value = Math.round(  0 );
   QB.arrayValue(baseSq, [ 1 ,   3]).value = Math.round(  5 );
   QB.arrayValue(baseSq, [ 2 ,   1]).value = Math.round(  2 );
   QB.arrayValue(baseSq, [ 2 ,   2]).value = Math.round(  4 );
   QB.arrayValue(baseSq, [ 2 ,   3]).value = Math.round(  6 );
   QB.arrayValue(baseSq, [ 3 ,   1]).value = Math.round(  3 );
   QB.arrayValue(baseSq, [ 3 ,   2]).value = Math.round(  8 );
   QB.arrayValue(baseSq, [ 3 ,   3]).value = Math.round(  1 );
   var ___v7083502 = 0; ___l4964820: for ( rot=  1; (1 > 0) ? ( rot <= (QB.func_Int( QB.func_Rnd() *  4))) : ( rot >= (QB.func_Int( QB.func_Rnd() *  4)));  rot+=1) { if (QB.halted()) { return; } ___v7083502++;   if (___v7083502 % 100 == 0) { await QB.autoLimit(); }
      var ___v8480288 = 0; ___l2865517: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v8480288++;   if (___v8480288 % 100 == 0) { await QB.autoLimit(); }
         var ___v1581147 = 0; ___l4628528: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v1581147++;   if (___v1581147 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(tmpSq, [ c ,   4 -  r]).value = Math.round( QB.arrayValue(baseSq, [ r ,   c]).value );
         } 
      } 
      var ___v9256943 = 0; ___l1406273: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v9256943++;   if (___v9256943 % 100 == 0) { await QB.autoLimit(); }
         var ___v1251712 = 0; ___l5601783: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v1251712++;   if (___v1251712 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(baseSq, [ r ,   c]).value = Math.round( QB.arrayValue(tmpSq, [ r ,   c]).value );
         } 
      } 
   } 
   flipH = Math.round( (QB.func_Int( QB.func_Rnd() *  2)) );
   if ( flipH ==   1) {
      var ___v418006 = 0; ___l7123582: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v418006++;   if (___v418006 % 100 == 0) { await QB.autoLimit(); }
         var ___v8835065 = 0; ___l9679630: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v8835065++;   if (___v8835065 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(tmpSq, [ r ,   4 -  c]).value = Math.round( QB.arrayValue(baseSq, [ r ,   c]).value );
         } 
      } 
      var ___v2872289 = 0; ___l7422838: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v2872289++;   if (___v2872289 % 100 == 0) { await QB.autoLimit(); }
         var ___v8760529 = 0; ___l4760628: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v8760529++;   if (___v8760529 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(baseSq, [ r ,   c]).value = Math.round( QB.arrayValue(tmpSq, [ r ,   c]).value );
         } 
      } 
   }
   startVal = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
   stepVal = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
   magicTarget = Math.round(  3 * ( startVal +  4 *  stepVal) );
   idx = Math.round(  0 );
   var ___v2733685 = 0; ___l4641077: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v2733685++;   if (___v2733685 % 100 == 0) { await QB.autoLimit(); }
      var ___v2303126 = 0; ___l3128102: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v2303126++;   if (___v2303126 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(magicSol, [ r ,   c]).value = Math.round(  startVal + QB.arrayValue(baseSq, [ r ,   c]).value  *  stepVal );
         idx = Math.round(  idx +  1 );
         QB.arrayValue(magicPool, [ idx]).value = Math.round(  startVal + ( idx -  1)  *  stepVal );
         QB.arrayValue(magicGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
   givenCnt = Math.round(  0 );
   var ___v7727412 = 0; ___l578226: while ( givenCnt < 3) { if (QB.halted()) { return; }___v7727412++;   if (___v7727412 % 100 == 0) { await QB.autoLimit(); }
      rPick = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
      cPick = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
      if (QB.arrayValue(cellLocked, [ rPick ,   cPick]).value  ==   0) {
         QB.arrayValue(cellLocked, [ rPick ,   cPick]).value = Math.round(  1 );
         QB.arrayValue(magicGrid, [ rPick ,   cPick]).value = Math.round( QB.arrayValue(magicSol, [ rPick ,   cPick]).value );
         givenCnt = Math.round(  givenCnt +  1 );
      }
   }
   magicSelR = Math.round(  1 );
   magicSelC = Math.round(  1 );
   var ___v5239835 = 0; ___l2231393: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v5239835++;   if (___v5239835 % 100 == 0) { await QB.autoLimit(); }
      var ___v6096269 = 0; ___l3528354: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v6096269++;   if (___v6096269 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
            magicSelR = Math.round(  r );
            magicSelC = Math.round(  c );
            return;
         }
      } 
   } 
}
async function sub_ClearMagicInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v8005836 = 0; ___l7967108: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v8005836++;   if (___v8005836 % 100 == 0) { await QB.autoLimit(); }
      var ___v8006881 = 0; ___l7810916: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v8006881++;   if (___v8006881 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   1) {
            QB.arrayValue(magicGrid, [ r ,   c]).value = Math.round( QB.arrayValue(magicSol, [ r ,   c]).value );
         } else {
            QB.arrayValue(magicGrid, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
}
async function sub_DrawMagicUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var k = 0;  /* INTEGER */ var bx = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 58 ,   122,   "MAGIC SUM = "  + (QB.func__Trim( (QB.func_Str(  magicTarget))))  + " (all lines)");
   sz = Math.round(  68 );
   var ___v8350763 = 0; ___l460368: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v8350763++;   if (___v8350763 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  144 + ( r -  1)  * ( sz +  4) );
      var ___v9455954 = 0; ___l5802013: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v9455954++;   if (___v9455954 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  74 + ( c -  1)  * ( sz +  4) );
         if (QB.arrayValue(magicGrid, [ r ,   c]).value  ==   0) {
            lbl = ".";
         } else {
            lbl = (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicGrid, [ r ,   c]).value))));
         }
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    lbl,   "MAGIC_SEL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
      } 
   } 
   var ___v6494954 = 0; ___l2346061: for ( k=  1; (1 > 0) ? ( k <=  5) : ( k >=  5);  k+=1) { if (QB.halted()) { return; } ___v6494954++;   if (___v6494954 % 100 == 0) { await QB.autoLimit(); }
      bx = Math.round(  8 + ( k -  1)  *  68 );
      await sub_RegisterBtn(  bx,    372,    62,    46,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicPool, [ k]).value)))) ,   "MAGIC_NUM" ,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicPool, [ k]).value)))));
   } 
   var ___v8676518 = 0; ___l2465634: for ( k=  6; (1 > 0) ? ( k <=  9) : ( k >=  9);  k+=1) { if (QB.halted()) { return; } ___v8676518++;   if (___v8676518 % 100 == 0) { await QB.autoLimit(); }
      bx = Math.round(  8 + ( k -  6)  *  68 );
      await sub_RegisterBtn(  bx,    424,    62,    46,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicPool, [ k]).value)))) ,   "MAGIC_NUM" ,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicPool, [ k]).value)))));
   } 
   await sub_RegisterBtn(  8 +  4 *  68,    424,    62,    46,   "CLR" ,   "MAGIC_CLR" ,   "");
   await sub_RegisterBtn(  8,    484,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    484,    226,    48,   "CHECK MAGIC" ,   "MAGIC_CHK" ,   "");
}
async function sub_VerifyMagicSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var k = 0;  /* INTEGER */ var v = 0;  /* INTEGER */ var found = 0;  /* INTEGER */ 
   var used = QB.initArray([{l: 1,u: 9}], 0);  /* INTEGER */ var lineSum = 0;  /* LONG */ var failReason = '';  /* STRING */ var ptsEarned = 0;  /* LONG */ 
   failReason = "";
   var ___v2785697 = 0; ___l9550090: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v2785697++;   if (___v2785697 % 100 == 0) { await QB.autoLimit(); }
      var ___v5044185 = 0; ___l2384908: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v5044185++;   if (___v5044185 % 100 == 0) { await QB.autoLimit(); }
         v = Math.round( QB.arrayValue(magicGrid, [ r ,   c]).value );
         if ( v ==   0) {
            failReason = "Fill all 9 squares first.";
            break ___l2384908;
         }
         found = Math.round(  0 );
         var ___v7853487 = 0; ___l4570625: for ( k=  1; (1 > 0) ? ( k <=  9) : ( k >=  9);  k+=1) { if (QB.halted()) { return; } ___v7853487++;   if (___v7853487 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(magicPool, [ k]).value  ==   v & QB.arrayValue(used, [ k]).value  ==   0) {
               QB.arrayValue(used, [ k]).value = Math.round(  1 );
               found = Math.round(  1 );
               break ___l4570625;
            }
         } 
         if ( found ==   0) {
            failReason = "Duplicate/invalid "  + (QB.func__Trim( (QB.func_Str(  v))))  + ".";
            break ___l2384908;
         }
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l9550090;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v483392 = 0; ___l9293355: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v483392++;   if (___v483392 % 100 == 0) { await QB.autoLimit(); }
         lineSum = Math.round( QB.arrayValue(magicGrid, [ r ,   1]).value  + QB.arrayValue(magicGrid, [ r ,   2]).value  + QB.arrayValue(magicGrid, [ r ,   3]).value );
         if ( lineSum !=   magicTarget) {
            failReason = "Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + " = "  + (QB.func__Trim( (QB.func_Str(  lineSum))))  + " (need "  + (QB.func__Trim( (QB.func_Str(  magicTarget))))  + ").";
            break ___l9293355;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v5268269 = 0; ___l2259350: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v5268269++;   if (___v5268269 % 100 == 0) { await QB.autoLimit(); }
         lineSum = Math.round( QB.arrayValue(magicGrid, [ 1 ,   c]).value  + QB.arrayValue(magicGrid, [ 2 ,   c]).value  + QB.arrayValue(magicGrid, [ 3 ,   c]).value );
         if ( lineSum !=   magicTarget) {
            failReason = "Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + " = "  + (QB.func__Trim( (QB.func_Str(  lineSum))))  + " (need "  + (QB.func__Trim( (QB.func_Str(  magicTarget))))  + ").";
            break ___l2259350;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      lineSum = Math.round( QB.arrayValue(magicGrid, [ 1 ,   1]).value  + QB.arrayValue(magicGrid, [ 2 ,   2]).value  + QB.arrayValue(magicGrid, [ 3 ,   3]).value );
      if ( lineSum !=   magicTarget) {
         failReason = "Main diag = "  + (QB.func__Trim( (QB.func_Str(  lineSum))))  + ".";
      }
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      lineSum = Math.round( QB.arrayValue(magicGrid, [ 1 ,   3]).value  + QB.arrayValue(magicGrid, [ 2 ,   2]).value  + QB.arrayValue(magicGrid, [ 3 ,   1]).value );
      if ( lineSum !=   magicTarget) {
         failReason = "Anti-diag = "  + (QB.func__Trim( (QB.func_Str(  lineSum))))  + ".";
      }
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      ptsEarned = Math.round(  150 - ( hintStage *  35) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "MAGIC SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg =  failReason + " (RETRY)";
      } else {
         statusMsg =  failReason + " -> NEW";
         await sub_InitMagicPuzzle();
      }
   }
}
async function sub_InitFutoPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var t = 0;  /* INTEGER */ 
   var rowOrder = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var colOrder = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var symMap = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ 
   var givenCnt = 0;  /* INTEGER */ var rPick = 0;  /* INTEGER */ var cPick = 0;  /* INTEGER */ 
   hintStage = Math.round(  0 );
   var ___v3373657 = 0; ___l8106138: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v3373657++;   if (___v3373657 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(rowOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(colOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(symMap, [ i]).value = Math.round(  i );
   } 
   var ___v6695693 = 0; ___l8102716: for ( i=  4; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v6695693++;   if (___v6695693 % 100 == 0) { await QB.autoLimit(); }
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(rowOrder, [ i]).value );
      QB.arrayValue(rowOrder, [ i]).value = Math.round( QB.arrayValue(rowOrder, [ j]).value );
      QB.arrayValue(rowOrder, [ j]).value = Math.round(  t );
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(colOrder, [ i]).value );
      QB.arrayValue(colOrder, [ i]).value = Math.round( QB.arrayValue(colOrder, [ j]).value );
      QB.arrayValue(colOrder, [ j]).value = Math.round(  t );
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(symMap, [ i]).value );
      QB.arrayValue(symMap, [ i]).value = Math.round( QB.arrayValue(symMap, [ j]).value );
      QB.arrayValue(symMap, [ j]).value = Math.round(  t );
   } 
   var ___v4955825 = 0; ___l9451308: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4955825++;   if (___v4955825 % 100 == 0) { await QB.autoLimit(); }
      var ___v9553361 = 0; ___l9003187: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9553361++;   if (___v9553361 % 100 == 0) { await QB.autoLimit(); }
         t = Math.round( ((QB.arrayValue(rowOrder, [ r]).value  + QB.arrayValue(colOrder, [ c]).value  -  2)  %  4)  +  1 );
         QB.arrayValue(futoSol, [ r ,   c]).value = Math.round( QB.arrayValue(symMap, [ t]).value );
         QB.arrayValue(futoGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
   var ___v8238317 = 0; ___l6701056: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8238317++;   if (___v8238317 % 100 == 0) { await QB.autoLimit(); }
      var ___v7167079 = 0; ___l6560495: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v7167079++;   if (___v7167079 % 100 == 0) { await QB.autoLimit(); }
         if (QB.func_Rnd() < 0.45) {
            if (QB.arrayValue(futoSol, [ r ,   c]).value  <QB.arrayValue(futoSol, [ r ,   c +  1]).value ) {
               QB.arrayValue(futoHSign, [ r ,   c]).value = Math.round(  1 );
            } else {
               QB.arrayValue(futoHSign, [ r ,   c]).value = Math.round(  2 );
            }
         } else {
            QB.arrayValue(futoHSign, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
   var ___v9403385 = 0; ___l5502967: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v9403385++;   if (___v9403385 % 100 == 0) { await QB.autoLimit(); }
      var ___v1427107 = 0; ___l2852889: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v1427107++;   if (___v1427107 % 100 == 0) { await QB.autoLimit(); }
         if (QB.func_Rnd() < 0.45) {
            if (QB.arrayValue(futoSol, [ r ,   c]).value  <QB.arrayValue(futoSol, [ r +  1 ,   c]).value ) {
               QB.arrayValue(futoVSign, [ r ,   c]).value = Math.round(  1 );
            } else {
               QB.arrayValue(futoVSign, [ r ,   c]).value = Math.round(  2 );
            }
         } else {
            QB.arrayValue(futoVSign, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
   givenCnt = Math.round(  0 );
   var ___v1713358 = 0; ___l5811264: while ( givenCnt < 4) { if (QB.halted()) { return; }___v1713358++;   if (___v1713358 % 100 == 0) { await QB.autoLimit(); }
      rPick = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      cPick = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      if (QB.arrayValue(cellLocked, [ rPick ,   cPick]).value  ==   0) {
         QB.arrayValue(cellLocked, [ rPick ,   cPick]).value = Math.round(  1 );
         QB.arrayValue(futoGrid, [ rPick ,   cPick]).value = Math.round( QB.arrayValue(futoSol, [ rPick ,   cPick]).value );
         givenCnt = Math.round(  givenCnt +  1 );
      }
   }
   futoSelR = Math.round(  1 );
   futoSelC = Math.round(  1 );
   var ___v7944405 = 0; ___l8718379: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v7944405++;   if (___v7944405 % 100 == 0) { await QB.autoLimit(); }
      var ___v1916894 = 0; ___l6418061: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v1916894++;   if (___v1916894 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
            futoSelR = Math.round(  r );
            futoSelC = Math.round(  c );
            return;
         }
      } 
   } 
}
async function sub_ClearFutoInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v3706889 = 0; ___l4535995: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v3706889++;   if (___v3706889 % 100 == 0) { await QB.autoLimit(); }
      var ___v9155227 = 0; ___l1984612: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9155227++;   if (___v9155227 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   1) {
            QB.arrayValue(futoGrid, [ r ,   c]).value = Math.round( QB.arrayValue(futoSol, [ r ,   c]).value );
         } else {
            QB.arrayValue(futoGrid, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
}
async function sub_DrawFutoUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var signStr = '';  /* STRING */ 
   sz = Math.round(  52 );
   gap = Math.round(  21 );
   var ___v7235677 = 0; ___l3507031: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v7235677++;   if (___v7235677 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  124 + ( r -  1)  * ( sz +  gap) );
      var ___v6368421 = 0; ___l2572564: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v6368421++;   if (___v6368421 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  45 + ( c -  1)  * ( sz +  gap) );
         if (QB.arrayValue(futoGrid, [ r ,   c]).value  ==   0) {
            lbl = ".";
         } else {
            lbl = (QB.func__Trim( (QB.func_Str( QB.arrayValue(futoGrid, [ r ,   c]).value))));
         }
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    lbl,   "FUTO_SEL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
         if ( c < 4) {
            if (QB.arrayValue(futoHSign, [ r ,   c]).value  > 0) {
               if (QB.arrayValue(futoHSign, [ r ,   c]).value  ==   1) {
                  signStr = "<";
               } else {
                  signStr = ">";
               }
               QB.sub_Color( (QB.func__RGB32(  255,    220,    110)) ,   (QB.func__RGB32(  18,    22,    30)));
               QB.sub__PrintString( gx +  sz +  6 ,   gy +  18,    signStr);
            }
         }
         if ( r < 4) {
            if (QB.arrayValue(futoVSign, [ r ,   c]).value  > 0) {
               if (QB.arrayValue(futoVSign, [ r ,   c]).value  ==   1) {
                  signStr = "^";
               } else {
                  signStr = "v";
               }
               QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
               QB.sub__PrintString( gx +  22 ,   gy +  sz +  3,    signStr);
            }
         }
      } 
   } 
   await sub_RegisterBtn(  8,    434,    62,    48,   "1" ,   "FUTO_NUM" ,   "1");
   await sub_RegisterBtn(  76,    434,    62,    48,   "2" ,   "FUTO_NUM" ,   "2");
   await sub_RegisterBtn(  144,    434,    62,    48,   "3" ,   "FUTO_NUM" ,   "3");
   await sub_RegisterBtn(  212,    434,    62,    48,   "4" ,   "FUTO_NUM" ,   "4");
   await sub_RegisterBtn(  280,    434,    72,    48,   "CLR" ,   "FUTO_CLR" ,   "");
   await sub_RegisterBtn(  8,    492,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    492,    226,    48,   "CHECK FUTO" ,   "FUTO_CHK" ,   "");
}
async function sub_VerifyFutoSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var v = 0;  /* INTEGER */ var mask = 0;  /* INTEGER */ var bit = 0;  /* INTEGER */ 
   var failReason = '';  /* STRING */ var ptsEarned = 0;  /* LONG */ 
   failReason = "";
   var ___v1241341 = 0; ___l7436295: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1241341++;   if (___v1241341 % 100 == 0) { await QB.autoLimit(); }
      mask = Math.round(  0 );
      var ___v4201618 = 0; ___l5675203: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4201618++;   if (___v4201618 % 100 == 0) { await QB.autoLimit(); }
         v = Math.round( QB.arrayValue(futoGrid, [ r ,   c]).value );
         if ( v < 1 |  v > 4) {
            failReason = "Fill all cells (1-4) first.";
            break ___l5675203;
         }
         bit = Math.round(  2 **  ( v -  1) );
         if (( mask &  bit)  !=   0) {
            failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + ".";
            break ___l5675203;
         }
         mask = Math.round(  mask |  bit );
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l7436295;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v7780154 = 0; ___l5013364: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v7780154++;   if (___v7780154 % 100 == 0) { await QB.autoLimit(); }
         mask = Math.round(  0 );
         var ___v7411288 = 0; ___l748705: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v7411288++;   if (___v7411288 % 100 == 0) { await QB.autoLimit(); }
            v = Math.round( QB.arrayValue(futoGrid, [ r ,   c]).value );
            bit = Math.round(  2 **  ( v -  1) );
            if (( mask &  bit)  !=   0) {
               failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + ".";
               break ___l748705;
            }
            mask = Math.round(  mask |  bit );
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l5013364;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v5910344 = 0; ___l2593828: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5910344++;   if (___v5910344 % 100 == 0) { await QB.autoLimit(); }
         var ___v3771478 = 0; ___l6243388: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v3771478++;   if (___v3771478 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(futoHSign, [ r ,   c]).value  ==   1 & QB.arrayValue(futoGrid, [ r ,   c]).value  >= QB.arrayValue(futoGrid, [ r ,   c +  1]).value ) {
               failReason = "Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + " violates '<' sign.";
               break ___l6243388;
            } else if (QB.arrayValue(futoHSign, [ r ,   c]).value  ==   2 & QB.arrayValue(futoGrid, [ r ,   c]).value  <= QB.arrayValue(futoGrid, [ r ,   c +  1]).value ) {
               failReason = "Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + " violates '>' sign.";
               break ___l6243388;
            }
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l2593828;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v1848342 = 0; ___l7480543: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v1848342++;   if (___v1848342 % 100 == 0) { await QB.autoLimit(); }
         var ___v5480064 = 0; ___l9134960: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v5480064++;   if (___v5480064 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(futoVSign, [ r ,   c]).value  ==   1 & QB.arrayValue(futoGrid, [ r ,   c]).value  >= QB.arrayValue(futoGrid, [ r +  1 ,   c]).value ) {
               failReason = "Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + " violates '^' sign.";
               break ___l9134960;
            } else if (QB.arrayValue(futoVSign, [ r ,   c]).value  ==   2 & QB.arrayValue(futoGrid, [ r ,   c]).value  <= QB.arrayValue(futoGrid, [ r +  1 ,   c]).value ) {
               failReason = "Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + " violates 'v' sign.";
               break ___l9134960;
            }
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l7480543;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      ptsEarned = Math.round(  150 - ( hintStage *  35) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "FUTOSHIKI SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg =  failReason + " (RETRY)";
      } else {
         statusMsg =  failReason + " -> NEW";
         await sub_InitFutoPuzzle();
      }
   }
}
async function sub_InitPyramidPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var givenCnt = 0;  /* INTEGER */ var rPick = 0;  /* INTEGER */ var cPick = 0;  /* INTEGER */ 
   hintStage = Math.round(  0 );
   var ___v1625032 = 0; ___l3704882: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1625032++;   if (___v1625032 % 100 == 0) { await QB.autoLimit(); }
      var ___v3065001 = 0; ___l6955768: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v3065001++;   if (___v3065001 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(pyrSol, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(pyrGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
   var ___v6242001 = 0; ___l307983: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v6242001++;   if (___v6242001 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(pyrSol, [ 4 ,   c]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  5))  +  1 );
   } 
   var ___v1790570 = 0; ___l2326054: for ( r=  3; ( - 1 > 0) ? ( r <=  1) : ( r >=  1);  r+= - 1) { if (QB.halted()) { return; } ___v1790570++;   if (___v1790570 % 100 == 0) { await QB.autoLimit(); }
      var ___v9327788 = 0; ___l2121997: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v9327788++;   if (___v9327788 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(pyrSol, [ r ,   c]).value = Math.round( QB.arrayValue(pyrSol, [ r +  1 ,   c]).value  + QB.arrayValue(pyrSol, [ r +  1 ,   c +  1]).value );
      } 
   } 
   givenCnt = Math.round(  0 );
   var ___v563632 = 0; ___l9985196: while ( givenCnt < 4) { if (QB.halted()) { return; }___v563632++;   if (___v563632 % 100 == 0) { await QB.autoLimit(); }
      rPick = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      cPick = Math.round( (QB.func_Int( QB.func_Rnd() *  rPick))  +  1 );
      if (QB.arrayValue(cellLocked, [ rPick ,   cPick]).value  ==   0) {
         QB.arrayValue(cellLocked, [ rPick ,   cPick]).value = Math.round(  1 );
         QB.arrayValue(pyrGrid, [ rPick ,   cPick]).value = Math.round( QB.arrayValue(pyrSol, [ rPick ,   cPick]).value );
         givenCnt = Math.round(  givenCnt +  1 );
      }
   }
   pyrSelR = Math.round(  4 );
   pyrSelC = Math.round(  1 );
   var ___v7294137 = 0; ___l3051346: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v7294137++;   if (___v7294137 % 100 == 0) { await QB.autoLimit(); }
      var ___v3339876 = 0; ___l6322965: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v3339876++;   if (___v3339876 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
            pyrSelR = Math.round(  r );
            pyrSelC = Math.round(  c );
            return;
         }
      } 
   } 
}
async function sub_ClearPyramidInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v1992245 = 0; ___l1853963: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1992245++;   if (___v1992245 % 100 == 0) { await QB.autoLimit(); }
      var ___v3030068 = 0; ___l1410772: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v3030068++;   if (___v3030068 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   1) {
            QB.arrayValue(pyrGrid, [ r ,   c]).value = Math.round( QB.arrayValue(pyrSol, [ r ,   c]).value );
         } else {
            QB.arrayValue(pyrGrid, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
}
async function sub_DrawPyramidUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var bw = 0;  /* INTEGER */ var bh = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ 
   var rowW = 0;  /* INTEGER */ var startX = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var k = 0;  /* INTEGER */ 
   bw = Math.round(  68 );
   bh = Math.round(  42 );
   gap = Math.round(  6 );
   var ___v5869009 = 0; ___l422547: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5869009++;   if (___v5869009 % 100 == 0) { await QB.autoLimit(); }
      rowW = Math.round(  r *  bw + ( r -  1)  *  gap );
      startX = Math.round(  QB.func_Fix(QB.func_Cint(( SCR_W -  rowW)  ) / QB.func_Cint(   2)) );
      gy = Math.round(  126 + ( r -  1)  * ( bh +  5) );
      var ___v7906302 = 0; ___l3532919: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v7906302++;   if (___v7906302 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  startX + ( c -  1)  * ( bw +  gap) );
         if (QB.arrayValue(pyrGrid, [ r ,   c]).value  ==   0) {
            lbl = ".";
         } else {
            lbl = (QB.func__Trim( (QB.func_Str( QB.arrayValue(pyrGrid, [ r ,   c]).value))));
         }
         await sub_RegisterBtn(  gx,    gy,    bw,    bh,    lbl,   "PYR_SEL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
      } 
   } 
   var ___v9623284 = 0; ___l4565817: for ( k=  1; (1 > 0) ? ( k <=  5) : ( k >=  5);  k+=1) { if (QB.halted()) { return; } ___v9623284++;   if (___v9623284 % 100 == 0) { await QB.autoLimit(); }
      await sub_RegisterBtn(  8 + ( k -  1)  *  68,    326,    62,    42,   (QB.func__Trim( (QB.func_Str(  k)))) ,   "PYR_SET" ,   (QB.func__Trim( (QB.func_Str(  k)))));
      await sub_RegisterBtn(  8 + ( k -  1)  *  68,    374,    62,    42,   (QB.func__Trim( (QB.func_Str(  k +  5)))) ,   "PYR_SET" ,   (QB.func__Trim( (QB.func_Str(  k +  5)))));
   } 
   await sub_RegisterBtn(  8,    424,    82,    44,   "-1" ,   "PYR_ADJ" ,   "-1");
   await sub_RegisterBtn(  95,    424,    82,    44,   "+1" ,   "PYR_ADJ" ,   "1");
   await sub_RegisterBtn(  182,    424,    82,    44,   "+5" ,   "PYR_ADJ" ,   "5");
   await sub_RegisterBtn(  269,    424,    83,    44,   "CLR" ,   "PYR_CLR" ,   "");
   await sub_RegisterBtn(  8,    482,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    482,    226,    48,   "CHECK PYR" ,   "PYR_CHK" ,   "");
}
async function sub_VerifyPyramidSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var failReason = '';  /* STRING */ var ptsEarned = 0;  /* LONG */ 
   failReason = "";
   var ___v508252 = 0; ___l6217849: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v508252++;   if (___v508252 % 100 == 0) { await QB.autoLimit(); }
      var ___v2362125 = 0; ___l7289751: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v2362125++;   if (___v2362125 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(pyrGrid, [ r ,   c]).value  <=  0) {
            failReason = "Fill all 10 bricks first.";
            break ___l7289751;
         }
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l6217849;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v9049419 = 0; ___l7769393: for ( r=  3; ( - 1 > 0) ? ( r <=  1) : ( r >=  1);  r+= - 1) { if (QB.halted()) { return; } ___v9049419++;   if (___v9049419 % 100 == 0) { await QB.autoLimit(); }
         var ___v4257040 = 0; ___l4578848: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v4257040++;   if (___v4257040 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(pyrGrid, [ r ,   c]).value  !=  QB.arrayValue(pyrGrid, [ r +  1 ,   c]).value  + QB.arrayValue(pyrGrid, [ r +  1 ,   c +  1]).value ) {
               failReason = "Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + " brick "  + (QB.func__Trim( (QB.func_Str(  c))))  + " <> sum below.";
               break ___l4578848;
            }
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l7769393;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      ptsEarned = Math.round(  150 - ( hintStage *  35) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "PYRAMID SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg =  failReason + " (RETRY)";
      } else {
         statusMsg =  failReason + " -> NEW";
         await sub_InitPyramidPuzzle();
      }
   }
}
async function sub_InitPrimePuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var primes = QB.initArray([{l: 1,u: 9}], 0);  /* INTEGER */ 
   var k = 0;  /* INTEGER */ var prod = 0;  /* LONG */ 
   var minTgt = 0;  /* LONG */ var maxTgt = 0;  /* LONG */ 
   hintStage = Math.round(  0 );
   if ( primeFactorGoal < 3 |  primeFactorGoal > 6) {
      primeFactorGoal = Math.round(  3 );
   }
   QB.arrayValue(primes, [ 1]).value = Math.round(  2 );
   QB.arrayValue(primes, [ 2]).value = Math.round(  3 );
   QB.arrayValue(primes, [ 3]).value = Math.round(  5 );
   QB.arrayValue(primes, [ 4]).value = Math.round(  7 );
   QB.arrayValue(primes, [ 5]).value = Math.round(  11 );
   QB.arrayValue(primes, [ 6]).value = Math.round(  13 );
   QB.arrayValue(primes, [ 7]).value = Math.round(  17 );
   QB.arrayValue(primes, [ 8]).value = Math.round(  19 );
   QB.arrayValue(primes, [ 9]).value = Math.round(  23 );
   ___v1323382: { var ___v3298027 =  primeFactorGoal; 
      if (___v3298027 ==  3) {___v3677371: { 
      minTgt = Math.round(  24 );
      maxTgt = Math.round(  360 );
      } } else if (___v3298027 ==  4) {___v1700242: { 
      minTgt = Math.round(  120 );
      maxTgt = Math.round(  1800 );
      } } else if (___v3298027 ==  5) {___v9252114: { 
      minTgt = Math.round(  480 );
      maxTgt = Math.round(  6500 );
      } } else { ___v1110047: { 
      minTgt = Math.round(  1500 );
      maxTgt = Math.round(  25000 );
    }  } } 
   var ___v4960895 = 0; ___l3870597: do { if (QB.halted()) { return; }___v4960895++;   if (___v4960895 % 100 == 0) { await QB.autoLimit(); }
      prod = Math.round(  1 );
      var ___v7081901 = 0; ___l449159: for ( k=  1; (1 > 0) ? ( k <=  primeFactorGoal) : ( k >=  primeFactorGoal);  k+=1) { if (QB.halted()) { return; } ___v7081901++;   if (___v7081901 % 100 == 0) { await QB.autoLimit(); }
         prod = Math.round(  prod * QB.arrayValue(primes, [(QB.func_Int( QB.func_Rnd() *  9))  +  1]).value );
      } 
   } while (( prod < minTgt |  prod > maxTgt))
   primeTarget = Math.round(  prod );
   await sub_ClearPrimeInputs();
}
async function sub_ClearPrimeInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   primeCount = Math.round(  0 );
}
async function sub_DrawPrimeUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var prodStr = '';  /* STRING */ var curProd = 0;  /* LONG */ var facLbl = '';  /* STRING */ 
   curProd = Math.round(  1 );
   prodStr = "";
   var ___v8341367 = 0; ___l9766071: for ( i=  1; (1 > 0) ? ( i <=  primeCount) : ( i >=  primeCount);  i+=1) { if (QB.halted()) { return; } ___v8341367++;   if (___v8341367 % 100 == 0) { await QB.autoLimit(); }
      curProd = Math.round(  curProd * QB.arrayValue(primeFactors, [ i]).value );
      if ( i > 1) {
         prodStr =  prodStr + " * ";
      }
      prodStr =  prodStr + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeFactors, [ i]).value))));
   } 
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   176,   (QB.func__RGB32(  26,    36,    52)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   176,   (QB.func__RGB32(  82,    165,    230)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   130,   "FACTOR TARGET ("  + (QB.func__Trim( (QB.func_Str(  primeFactorGoal))))  + " primes):");
   QB.sub_Color( (QB.func__RGB32(  255,    230,    110)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   150,   (QB.func__Trim( (QB.func_Str(  primeTarget)))));
   QB.sub_Line(false,  8 ,   184, false,  SCR_W -  8 ,   238,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   184, false,  SCR_W -  8 ,   238,   (QB.func__RGB32(  82,    200,    128)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  34,    42,    56)));
   if ( primeCount ==   0) {
      QB.sub__PrintString( 18 ,   203,   "Tap "  + (QB.func__Trim( (QB.func_Str(  primeFactorGoal))))  + " prime factors below...");
   } else {
      QB.sub__PrintString( 18 ,   203,   (QB.func_Left(  prodStr + " = "  + (QB.func__Trim( (QB.func_Str(  curProd)))) ,    40)));
   }
   await sub_RegisterBtn(  8,    252,    110,    48,   "2" ,   "PRIME_ADD" ,   "2");
   await sub_RegisterBtn(  125,    252,    110,    48,   "3" ,   "PRIME_ADD" ,   "3");
   await sub_RegisterBtn(  242,    252,    110,    48,   "5" ,   "PRIME_ADD" ,   "5");
   await sub_RegisterBtn(  8,    306,    110,    48,   "7" ,   "PRIME_ADD" ,   "7");
   await sub_RegisterBtn(  125,    306,    110,    48,   "11" ,   "PRIME_ADD" ,   "11");
   await sub_RegisterBtn(  242,    306,    110,    48,   "13" ,   "PRIME_ADD" ,   "13");
   await sub_RegisterBtn(  8,    360,    110,    48,   "17" ,   "PRIME_ADD" ,   "17");
   await sub_RegisterBtn(  125,    360,    110,    48,   "19" ,   "PRIME_ADD" ,   "19");
   await sub_RegisterBtn(  242,    360,    110,    48,   "23" ,   "PRIME_ADD" ,   "23");
   facLbl = (QB.func__Trim( (QB.func_Str(  primeFactorGoal))))  + " FAC";
   await sub_RegisterBtn(  8,    422,    82,    46,    facLbl,   "PRIME_FAC" ,   "");
   await sub_RegisterBtn(  95,    422,    82,    46,   "BKSP" ,   "PRIME_BKSP" ,   "");
   await sub_RegisterBtn(  182,    422,    82,    46,   "CLEAR" ,   "PRIME_CLR" ,   "");
   await sub_RegisterBtn(  269,    422,    83,    46,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  8,    480,    344,    54,   "CHECK PRIMES" ,   "PRIME_CHK" ,   "");
}
async function sub_VerifyPrimeSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var curProd = 0;  /* LONG */ var ptsEarned = 0;  /* LONG */ 
   if ( primeCount ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Tap prime factors first!";
      return;
   }
   curProd = Math.round(  1 );
   var ___v4210256 = 0; ___l9607057: for ( i=  1; (1 > 0) ? ( i <=  primeCount) : ( i >=  primeCount);  i+=1) { if (QB.halted()) { return; } ___v4210256++;   if (___v4210256 % 100 == 0) { await QB.autoLimit(); }
      curProd = Math.round(  curProd * QB.arrayValue(primeFactors, [ i]).value );
   } 
   if ( curProd ==   primeTarget) {
      ptsEarned = Math.round(  100 + ( primeFactorGoal -  3)  *  30 - ( hintStage *  25) );
      if ( ptsEarned < 20) {
         ptsEarned = Math.round(  20 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "FACTORED! = "  + (QB.func__Trim( (QB.func_Str(  primeTarget))))  + " (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
      await sub_InitPrimePuzzle();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         await sub_ClearPrimeInputs();
         statusMsg = "Product = "  + (QB.func__Trim( (QB.func_Str(  curProd))))  + " -> RETRY.";
      } else {
         statusMsg = "Product = "  + (QB.func__Trim( (QB.func_Str(  curProd))))  + " -> NEW.";
         await sub_InitPrimePuzzle();
      }
   }
}
async function sub_BuildFirst250Primes() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var count = 0;  /* INTEGER */ var candidate = 0;  /* INTEGER */ var d = 0;  /* INTEGER */ var isP = 0;  /* INTEGER */ 
   count = Math.round(  0 );
   candidate = Math.round(  2 );
   var ___v2833481 = 0; ___l7074853: while ( count < 250) { if (QB.halted()) { return; }___v2833481++;   if (___v2833481 % 100 == 0) { await QB.autoLimit(); }
      isP = Math.round(  1 );
      d = Math.round(  2 );
      var ___v7671505 = 0; ___l9375345: while ( d *  d <=  candidate) { if (QB.halted()) { return; }___v7671505++;   if (___v7671505 % 100 == 0) { await QB.autoLimit(); }
         if (( candidate %  d)  ==   0) {
            isP = Math.round(  0 );
            break ___l9375345;
         }
         d = Math.round(  d +  1 );
      }
      if ( isP ==   1) {
         count = Math.round(  count +  1 );
         QB.arrayValue(primeList, [ count]).value = Math.round(  candidate );
      }
      candidate = Math.round(  candidate +  1 );
   }
}
async function sub_InitPrime250Mode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   p250Index = Math.round(  1 );
   p250Input = "";
   p250Streak = Math.round(  0 );
   p250ListOpen = Math.round(  0 );
   p250ListPage = Math.round(  0 );
   hintStage = Math.round(  0 );
}
async function sub_DrawPrime250UI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var bw = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ var prevInfo = '';  /* STRING */ 
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   184,   (QB.func__RGB32(  26,    36,    52)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   184,   (QB.func__RGB32(  82,    165,    230)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   130,   "ENTER PRIME #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " OF 250");
   if ( p250Index > 1) {
      prevInfo = "Prev (#"  + (QB.func__Trim( (QB.func_Str(  p250Index -  1))))  + "): "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeList, [ p250Index -  1]).value))))  + "  |  Streak: "  + (QB.func__Trim( (QB.func_Str(  p250Streak))));
   } else {
      prevInfo = "First prime (smallest > 1) | Streak: 0";
   }
   QB.sub_Color( (QB.func__RGB32(  255,    230,    110)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   154,   (QB.func_Left(  prevInfo,    40)));
   QB.sub_Line(false,  8 ,   192, false,  SCR_W -  8 ,   246,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   192, false,  SCR_W -  8 ,   246,   (QB.func__RGB32(  82,    200,    128)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  34,    42,    56)));
   if ((QB.func_Len(  p250Input))  ==   0) {
      QB.sub__PrintString( 18 ,   211,   "Type prime digits below...");
   } else {
      QB.sub__PrintString( 18 ,   211,    p250Input);
   }
   bw = Math.round(  64 );
   gap = Math.round(  6 );
   by = Math.round(  262 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    46,   "1" ,   "P250_DIG" ,   "1");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    46,   "2" ,   "P250_DIG" ,   "2");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    46,   "3" ,   "P250_DIG" ,   "3");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    46,   "4" ,   "P250_DIG" ,   "4");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    46,   "5" ,   "P250_DIG" ,   "5");
   by = Math.round(  314 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    46,   "6" ,   "P250_DIG" ,   "6");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    46,   "7" ,   "P250_DIG" ,   "7");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    46,   "8" ,   "P250_DIG" ,   "8");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    46,   "9" ,   "P250_DIG" ,   "9");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    46,   "0" ,   "P250_DIG" ,   "0");
   await sub_RegisterBtn(  8,    372,    82,    46,   "BKSP" ,   "P250_BKSP" ,   "");
   await sub_RegisterBtn(  95,    372,    82,    46,   "REVEAL" ,   "P250_REV" ,   "");
   await sub_RegisterBtn(  182,    372,    82,    46,   "LIST 250" ,   "P250_LIST_OPEN" ,   "");
   await sub_RegisterBtn(  269,    372,    83,    46,   "RESET" ,   "P250_RST" ,   "");
   await sub_RegisterBtn(  8,    430,    344,    56,   "CHECK PRIME #"  + (QB.func__Trim( (QB.func_Str(  p250Index)))) ,   "P250_CHK" ,   "");
}
async function sub_VerifyPrime250Entry() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var guessVal = 0;  /* LONG */ var expectedVal = 0;  /* LONG */ 
   if ((QB.func_Len(  p250Input))  ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Enter a number first!";
      return;
   }
   guessVal = Math.round( (QB.func_Val(  p250Input)) );
   expectedVal = Math.round( QB.arrayValue(primeList, [ p250Index]).value );
   if ( guessVal ==   expectedVal) {
      p250Streak = Math.round(  p250Streak +  1 );
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  25 );
      statusIsError = Math.round(  0 );
      if ( p250Index < 250) {
         statusMsg = "CORRECT! #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " = "  + (QB.func__Trim( (QB.func_Str(  expectedVal))))  + " (+25 pts)";
         p250Index = Math.round(  p250Index +  1 );
         p250Input = "";
         await sub_QueueTone(  740,    45);
      } else {
         statusMsg = "ALL 250 PRIMES COMPLETED! (+25 pts)";
         p250Input = "";
         await sub_QueueWinChime();
      }
   } else {
      p250Streak = Math.round(  0 );
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      statusMsg = "Not "  + (QB.func__Trim( (QB.func_Str(  guessVal))))  + " -> try #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " again (or REVEAL).";
      p250Input = "";
   }
}
async function sub_DrawPrime250Overlay() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var startIdx = 0;  /* INTEGER */ var row = 0;  /* INTEGER */ var col = 0;  /* INTEGER */ var idx = 0;  /* INTEGER */ 
   var xPos = 0;  /* INTEGER */ var yPos = 0;  /* INTEGER */ var cellTxt = '';  /* STRING */ 
   QB.sub_Line(false,  6 ,   48, false,  SCR_W -  6 ,   SCR_H -  8,   (QB.func__RGB32(  14,    18,    26)) , 'BF', undefined);
   QB.sub_Line(false,  6 ,   48, false,  SCR_W -  6 ,   SCR_H -  8,   (QB.func__RGB32(  110,    175,    235)) , 'B', undefined);
   startIdx = Math.round(  p250ListPage *  50 +  1 );
   QB.sub_Color( (QB.func__RGB32(  255,    224,    110)) ,   (QB.func__RGB32(  14,    18,    26)));
   QB.sub__PrintString( 16 ,   58,   "FIRST 250 PRIMES (#"  + (QB.func__Trim( (QB.func_Str(  startIdx))))  + "-#"  + (QB.func__Trim( (QB.func_Str(  startIdx +  49))))  + ")");
   QB.sub_Color( (QB.func__RGB32(  235,    242,    250)) ,   (QB.func__RGB32(  14,    18,    26)));
   var ___v1274760 = 0; ___l892766: for ( row=  0; (1 > 0) ? ( row <=  9) : ( row >=  9);  row+=1) { if (QB.halted()) { return; } ___v1274760++;   if (___v1274760 % 100 == 0) { await QB.autoLimit(); }
      yPos = Math.round(  84 +  row *  44 );
      var ___v9253367 = 0; ___l6866450: for ( col=  0; (1 > 0) ? ( col <=  4) : ( col >=  4);  col+=1) { if (QB.halted()) { return; } ___v9253367++;   if (___v9253367 % 100 == 0) { await QB.autoLimit(); }
         idx = Math.round(  startIdx +  col *  10 +  row );
         xPos = Math.round(  12 +  col *  68 );
         cellTxt = (QB.func__Trim( (QB.func_Str(  idx))))  + ":"  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeList, [ idx]).value))));
         QB.sub__PrintString( xPos ,   yPos,    cellTxt);
      } 
   } 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  14,    18,    26)));
   QB.sub__PrintString( 272 ,   548,   "Pg "  + (QB.func__Trim( (QB.func_Str(  p250ListPage +  1))))  + "/5");
   if ( p250ListPage > 0) {
      await sub_RegisterBtn(  14,    576,    92,    46,   "PREV" ,   "P250_LIST_PREV" ,   "");
   }
   if ( p250ListPage < 4) {
      await sub_RegisterBtn(  114,    576,    96,    46,   "NEXT" ,   "P250_LIST_NEXT" ,   "");
   }
   await sub_RegisterBtn(  236,    576,    110,    46,   "CLOSE" ,   "P250_LIST_CLOSE" ,   "");
}
async function sub_InitBomberDefaults() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   bSubMode = Math.round(  0 );
   bProdRangeMode = Math.round(  0 );
   bMinFac = Math.round(  10 );
   bMaxFac = Math.round(  20 );
   bFixedTbl = Math.round(  17 );
   bEditField = Math.round(  0 );
   bRootDeg = Math.round(  2 );
   bRootMaxVal = Math.round(  400 );
   bReplayFails = Math.round(  0 );
   bFailCount = Math.round(  0 );
   bStreakHits = Math.round(  0 );
   bBombSpeed =  0.55;
   bPaused = Math.round(  0 );
   bBulletActive = Math.round(  0 );
   bBulletIsDud = Math.round(  0 );
   bDudPopTimer = Math.round(  0 );
   bFxTimer = Math.round(  0 );
   await sub_SpawnBomberSortie();
}
async function func_BomberRootMin(deg/*INTEGER*/) {
if (QB.halted()) { return; }; deg = Math.round(deg); 
var BomberRootMin = null;
/* implicit variables: */ 
   var p = 0;  /* LONG */ var k = 0;  /* INTEGER */ 
   p = Math.round(  1 );
   var ___v6004682 = 0; ___l6481653: for ( k=  1; (1 > 0) ? ( k <=  deg) : ( k >=  deg);  k+=1) { if (QB.halted()) { return; } ___v6004682++;   if (___v6004682 % 100 == 0) { await QB.autoLimit(); }
      p = Math.round(  p *  2 );
   } 
   if ( p < 100) {
      BomberRootMin = Math.round(  100 );
   } else {
      BomberRootMin = Math.round(  p );
   }
return BomberRootMin;
}
async function sub_EnforceBomberBounds() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var rMin = 0;  /* LONG */ 
   if ( bMinFac < 2) {
      bMinFac = Math.round(  2 );
   }
   if ( bMinFac > 50) {
      bMinFac = Math.round(  50 );
   }
   if ( bMaxFac < bMinFac) {
      bMaxFac = Math.round(  bMinFac );
   }
   if ( bMaxFac > 99) {
      bMaxFac = Math.round(  99 );
   }
   if ( bFixedTbl < 2) {
      bFixedTbl = Math.round(  2 );
   }
   if ( bFixedTbl > 50) {
      bFixedTbl = Math.round(  50 );
   }
   if ( bRootDeg < 2) {
      bRootDeg = Math.round(  2 );
   }
   if ( bRootDeg > 9) {
      bRootDeg = Math.round(  9 );
   }
   rMin = Math.round( (await func_BomberRootMin(  bRootDeg)) );
   if ( bRootMaxVal < rMin) {
      bRootMaxVal = Math.round(  rMin );
   }
   if ( bRootMaxVal > 1000000) {
      bRootMaxVal = Math.round(  1000000 );
   }
}
async function sub_SpawnBomberSortie() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var a = 0;  /* LONG */ var b = 0;  /* LONG */ var k = 0;  /* INTEGER */ var baseRoot = 0;  /* LONG */ var powVal = 0;  /* LONG */ 
   var minRoot = 0;  /* LONG */ var maxRoot = 0;  /* LONG */ var rMin = 0;  /* LONG */ 
   await sub_EnforceBomberBounds();
   bInputStr = "";
   bBulletActive = Math.round(  0 );
   bBulletIsDud = Math.round(  0 );
   bBombDropped = Math.round(  0 );
   bCurrentIsFail = Math.round(  0 );
   if (QB.func_Rnd() < 0.5) {
      bPlaneDir = Math.round(  1 );
      bPlaneX =  24;
      bDropX =  85 + (QB.func_Int( QB.func_Rnd() *  190));
   } else {
      bPlaneDir = Math.round(  - 1 );
      bPlaneX =  SCR_W -  24;
      bDropX =  85 + (QB.func_Int( QB.func_Rnd() *  190));
   }
   if ( bReplayFails ==   1 &  bFailCount > 0) {
      bBombLabel = QB.arrayValue(bFailLabel, [ 1]).value;
      bBombAnswer = Math.round( QB.arrayValue(bFailAns, [ 1]).value );
      bCurrentIsFail = Math.round(  1 );
      bBombX =  bDropX;
      bBombY =  146;
      return;
   }
   if ( bSubMode ==   0) {
      if ( bProdRangeMode ==   0) {
         a = Math.round(  bMinFac + (QB.func_Int( QB.func_Rnd() * ( bMaxFac -  bMinFac +  1))) );
         b = Math.round(  bMinFac + (QB.func_Int( QB.func_Rnd() * ( bMaxFac -  bMinFac +  1))) );
      } else {
         a = Math.round(  bFixedTbl );
         b = Math.round(  2 + (QB.func_Int( QB.func_Rnd() *  19)) );
         if (QB.func_Rnd() < 0.5) {
            var ___v686938 = [ a,   b]; QB.sub_Swap(___v686938);  a = ___v686938[0];    b = ___v686938[1];
         }
      }
      bBombLabel = "("  + (QB.func__Trim( (QB.func_Str(  a))))  + "x"  + (QB.func__Trim( (QB.func_Str(  b))))  + ")";
      bBombAnswer = Math.round(  a *  b );
   } else {
      rMin = Math.round( (await func_BomberRootMin(  bRootDeg)) );
      minRoot = Math.round(  2 );
      var ___v2550619 = 0; ___l6261140: while ( 1) { if (QB.halted()) { return; }___v2550619++;   if (___v2550619 % 100 == 0) { await QB.autoLimit(); }
         powVal = Math.round(  1 );
         var ___v468768 = 0; ___l9020927: for ( k=  1; (1 > 0) ? ( k <=  bRootDeg) : ( k >=  bRootDeg);  k+=1) { if (QB.halted()) { return; } ___v468768++;   if (___v468768 % 100 == 0) { await QB.autoLimit(); }
            powVal = Math.round(  powVal *  minRoot );
         } 
         if ( powVal >=  rMin) {
            break ___l6261140;
         }
         minRoot = Math.round(  minRoot +  1 );
      }
      maxRoot = Math.round(  minRoot );
      var ___v7037287 = 0; ___l2923950: while ( 1) { if (QB.halted()) { return; }___v7037287++;   if (___v7037287 % 100 == 0) { await QB.autoLimit(); }
         powVal = Math.round(  1 );
         var ___v8900539 = 0; ___l4635630: for ( k=  1; (1 > 0) ? ( k <=  bRootDeg) : ( k >=  bRootDeg);  k+=1) { if (QB.halted()) { return; } ___v8900539++;   if (___v8900539 % 100 == 0) { await QB.autoLimit(); }
            powVal = Math.round(  powVal * ( maxRoot +  1) );
         } 
         if ( powVal > bRootMaxVal |  maxRoot >=  999) {
            break ___l2923950;
         }
         maxRoot = Math.round(  maxRoot +  1 );
      }
      baseRoot = Math.round(  minRoot + (QB.func_Int( QB.func_Rnd() * ( maxRoot -  minRoot +  1))) );
      powVal = Math.round(  1 );
      var ___v5389045 = 0; ___l4301001: for ( k=  1; (1 > 0) ? ( k <=  bRootDeg) : ( k >=  bRootDeg);  k+=1) { if (QB.halted()) { return; } ___v5389045++;   if (___v5389045 % 100 == 0) { await QB.autoLimit(); }
         powVal = Math.round(  powVal *  baseRoot );
      } 
      if ( bRootDeg ==   2) {
         bBombLabel = "sqrt("  + (QB.func__Trim( (QB.func_Str(  powVal))))  + ")";
      } else {
         bBombLabel = (QB.func__Trim( (QB.func_Str(  bRootDeg))))  + "rt("  + (QB.func__Trim( (QB.func_Str(  powVal))))  + ")";
      }
      bBombAnswer = Math.round(  baseRoot );
   }
   bBombX =  bDropX;
   bBombY =  146;
}
async function sub_AddBomberFail(lbl/*STRING*/,ans/*LONG*/) {
if (QB.halted()) { return; }; ans = Math.round(ans); 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var ___v6258740 = 0; ___l4631627: for ( i=  1; (1 > 0) ? ( i <=  bFailCount) : ( i >=  bFailCount);  i+=1) { if (QB.halted()) { return; } ___v6258740++;   if (___v6258740 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(bFailLabel, [ i]).value  ==   lbl) {
         return;
      }
   } 
   if ( bFailCount < 40) {
      bFailCount = Math.round(  bFailCount +  1 );
      QB.arrayValue(bFailLabel, [ bFailCount]).value =  lbl;
      QB.arrayValue(bFailAns, [ bFailCount]).value = Math.round(  ans );
   }
}
async function sub_RemoveFirstBomberFail() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   if ( bFailCount <=  0) {
      return;
   }
   var ___v1344295 = 0; ___l2687825: for ( i=  1; (1 > 0) ? ( i <=  bFailCount -  1) : ( i >=  bFailCount -  1);  i+=1) { if (QB.halted()) { return; } ___v1344295++;   if (___v1344295 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(bFailLabel, [ i]).value = QB.arrayValue(bFailLabel, [ i +  1]).value;
      QB.arrayValue(bFailAns, [ i]).value = Math.round( QB.arrayValue(bFailAns, [ i +  1]).value );
   } 
   bFailCount = Math.round(  bFailCount -  1 );
}
async function sub_UpdateBomberFrame() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var groundY = 0;  /* SINGLE */ 
   groundY =  354;
   if ( bFxTimer > 0) {
      bFxTimer = Math.round(  bFxTimer -  1 );
   }
   if ( bDudPopTimer > 0) {
      bDudPopTimer = Math.round(  bDudPopTimer -  1 );
   }
   if ( bPaused ==   1) {
      return;
   }
   bPlaneX =  bPlaneX +  bPlaneDir *  2.2;
   if ( bBombDropped ==   0) {
      if (( bPlaneDir ==   1 &  bPlaneX >=  bDropX)  | ( bPlaneDir ==   - 1 &  bPlaneX <=  bDropX) ) {
         bBombDropped = Math.round(  1 );
         bBombX =  bPlaneX;
         bBombY =  146;
      }
   }
   if ( bBombDropped ==   1 & ( bBulletActive ==   0 |  bBulletIsDud ==   1) ) {
      bBombY =  bBombY +  bBombSpeed;
      if ( bBombY >=  groundY) {
         bFxType = Math.round(  2 );
         bFxX =  bBombX;
         bFxY =  groundY;
         bFxTimer = Math.round(  24 );
         bStreakHits = Math.round(  0 );
         statusIsError = Math.round(  1 );
         statusMsg = "IMPACT! "  +  bBombLabel + " = "  + (QB.func__Trim( (QB.func_Str(  bBombAnswer))));
         await sub_AddBomberFail(  bBombLabel,    bBombAnswer);
         await sub_QueueTone(  150,    180);
         await sub_SpawnBomberSortie();
         return;
      }
   }
   if ( bBulletActive ==   1) {
      bBulletY =  bBulletY -  14;
      if ( bBulletY <=  bBombY +  8) {
         bBulletActive = Math.round(  0 );
         if ( bBulletIsDud ==   0) {
            bFxType = Math.round(  1 );
            bFxX =  bBombX;
            bFxY =  bBombY;
            bFxTimer = Math.round(  22 );
            solvedCount = Math.round(  solvedCount +  1 );
            scoreTotal = Math.round(  scoreTotal +  50 );
            bStreakHits = Math.round(  bStreakHits +  1 );
            if (( bStreakHits %  5)  ==   0) {
               bBombSpeed =  bBombSpeed +  0.12;
               if ( bBombSpeed > 2.4) {
                  bBombSpeed =  2.4;
               }
            }
            if ( bCurrentIsFail ==   1) {
               await sub_RemoveFirstBomberFail();
            }
            statusIsError = Math.round(  0 );
            statusMsg = "INTERCEPT! "  +  bBombLabel + " = "  + (QB.func__Trim( (QB.func_Str(  bBombAnswer))))  + " (+50)";
            await sub_QueueWinChime();
            await sub_SpawnBomberSortie();
         } else {
            bBulletIsDud = Math.round(  0 );
            bDudPopTimer = Math.round(  14 );
            statusIsError = Math.round(  1 );
            statusMsg = "DUD! Bullet bounced off bomb!";
            await sub_QueueTone(  210,    75);
         }
      }
   }
}
async function sub_CheckBomberAnswer() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var guessVal = 0;  /* LONG */ 
   if ( bPaused ==   1) {
      statusIsError = Math.round(  1 );
      statusMsg = "Unpause first to fire!";
      return;
   }
   if ( bBulletActive ==   1) {
      return;
   }
   if ( bBombDropped ==   0) {
      bBombDropped = Math.round(  1 );
      bBombX =  bPlaneX;
      bBombY =  146;
   }
   if ((QB.func_Len(  bInputStr))  > 0) {
      guessVal = Math.round( (QB.func_Val(  bInputStr)) );
   } else {
      guessVal = Math.round(  -  1 );
   }
   if ( guessVal ==   bBombAnswer) {
      bBulletActive = Math.round(  1 );
      bBulletIsDud = Math.round(  0 );
      bBulletY =  342;
      await sub_QueueTone(  880,    45);
   } else {
      bBulletActive = Math.round(  1 );
      bBulletIsDud = Math.round(  1 );
      bBulletY =  342;
      bInputStr = "";
      await sub_QueueTone(  310,    40);
   }
}
async function sub_DrawBomberUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var turretX = 0;  /* SINGLE */ var bw = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ 
   var subLbl = '';  /* STRING */ var replayLbl = '';  /* STRING */ var cfg1Lbl = '';  /* STRING */ var cfg2Lbl = '';  /* STRING */ 
   var boxW = 0;  /* INTEGER */ var bx = 0;  /* INTEGER */ var r = 0;  /* SINGLE */ 
   var ansLine = '';  /* STRING */ var typedVal = 0;  /* LONG */ var powCheck = 0;  /* DOUBLE */ var k = 0;  /* INTEGER */ 
   QB.sub_Line(false,  8 ,   120, false,  SCR_W -  8 ,   364,   (QB.func__RGB32(  14,    22,    36)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   120, false,  SCR_W -  8 ,   364,   (QB.func__RGB32(  72,    110,    155)) , 'B', undefined);
   QB.sub_Line(false,  8 ,   354, false,  SCR_W -  8 ,   364,   (QB.func__RGB32(  58,    92,    62)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   354, false,  SCR_W -  8 ,   354,   (QB.func__RGB32(  120,    210,    130)), undefined, undefined);
   if ( bPlaneX >=  14 &  bPlaneX <=  SCR_W -  14) {
      QB.sub_Line(false,  bPlaneX -  18 ,   132, false,  bPlaneX +  18 ,   138,   (QB.func__RGB32(  180,    205,    235)) , 'BF', undefined);
      if ( bPlaneDir ==   1) {
         QB.sub_Line(false,  bPlaneX +  18 ,   132, false,  bPlaneX +  26 ,   138,   (QB.func__RGB32(  255,    210,    90)) , 'BF', undefined);
         QB.sub_Line(false,  bPlaneX -  18 ,   126, false,  bPlaneX -  12 ,   132,   (QB.func__RGB32(  140,    175,    220)) , 'BF', undefined);
      } else {
         QB.sub_Line(false,  bPlaneX -  26 ,   132, false,  bPlaneX -  18 ,   138,   (QB.func__RGB32(  255,    210,    90)) , 'BF', undefined);
         QB.sub_Line(false,  bPlaneX +  12 ,   126, false,  bPlaneX +  18 ,   132,   (QB.func__RGB32(  140,    175,    220)) , 'BF', undefined);
      }
   }
   if ( bBombDropped ==   0) {
      turretX =  bPlaneX;
   } else {
      turretX =  bBombX;
   }
   if ( turretX < 24) {
      turretX =  24;
   }
   if ( turretX > SCR_W -  24) {
      turretX =  SCR_W -  24;
   }
   QB.sub_Line(false,  turretX -  16 ,   344, false,  turretX +  16 ,   353,   (QB.func__RGB32(  90,    185,    235)) , 'BF', undefined);
   QB.sub_Line(false,  turretX -  4 ,   332, false,  turretX +  4 ,   344,   (QB.func__RGB32(  220,    240,    255)) , 'BF', undefined);
   if ( bBombDropped ==   1) {
      boxW = Math.round( (QB.func_Len(  bBombLabel))  *  8 +  12 );
      bx = Math.round(  bBombX - QB.func_Fix(QB.func_Cint(  boxW ) / QB.func_Cint(   2)) );
      if ( bx < 12) {
         bx = Math.round(  12 );
      }
      if ( bx +  boxW > SCR_W -  12) {
         bx = Math.round(  SCR_W -  12 -  boxW );
      }
      QB.sub_Line(false,  bx ,   bBombY -  10, false,  bx +  boxW ,   bBombY +  10,   (QB.func__RGB32(  165,    48,    48)) , 'BF', undefined);
      QB.sub_Line(false,  bx ,   bBombY -  10, false,  bx +  boxW ,   bBombY +  10,   (QB.func__RGB32(  255,    195,    110)) , 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  165,    48,    48)));
      QB.sub__PrintString( bx +  6 ,   bBombY -  8,    bBombLabel);
   }
   if ( bBulletActive ==   1) {
      if ( bBulletIsDud ==   0) {
         QB.sub_Line(false,  turretX -  3 ,   bBulletY -  8, false,  turretX +  3 ,   bBulletY +  4,   (QB.func__RGB32(  110,    255,    230)) , 'BF', undefined);
      } else {
         QB.sub_Line(false,  turretX -  2 ,   bBulletY -  6, false,  turretX +  2 ,   bBulletY +  3,   (QB.func__RGB32(  170,    175,    185)) , 'BF', undefined);
      }
   }
   if ( bDudPopTimer > 0) {
      QB.sub_Circle(false,  bBombX ,   bBombY +  10,   ( 15 -  bDudPopTimer)  *  0.9 ,  (QB.func__RGB32(  180,    185,    195)));
   }
   if ( bFxTimer > 0) {
      r = ( 25 -  bFxTimer)  *  1.6;
      if ( bFxType ==   1) {
         QB.sub_Circle(false,  bFxX ,   bFxY,    r ,  (QB.func__RGB32(  110,    255,    220)));
         QB.sub_Circle(false,  bFxX ,   bFxY,    r *  0.6 ,  (QB.func__RGB32(  255,    235,    120)));
      } else {
         QB.sub_Circle(false,  bFxX ,   bFxY,    r ,  (QB.func__RGB32(  255,    90,    45)));
         QB.sub_Circle(false,  bFxX ,   bFxY,    r *  0.65 ,  (QB.func__RGB32(  255,    200,    60)));
      }
   }
   if ( bPaused ==   1) {
      QB.sub_Line(false,  115 ,   224, false,  245 ,   254,   (QB.func__RGB32(  30,    36,    48)) , 'BF', undefined);
      QB.sub_Line(false,  115 ,   224, false,  245 ,   254,   (QB.func__RGB32(  255,    210,    90)) , 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  255,    210,    90)) ,   (QB.func__RGB32(  30,    36,    48)));
      QB.sub__PrintString( 148 ,   231,   "PAUSED");
   }
   QB.sub_Line(false,  8 ,   370, false,  SCR_W -  8 ,   396,   (QB.func__RGB32(  28,    36,    48)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   370, false,  SCR_W -  8 ,   396,   (QB.func__RGB32(  82,    200,    128)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  28,    36,    48)));
   if ((QB.func_Len(  bInputStr))  ==   0) {
      ansLine = "Answer: _   (Streak: "  + (QB.func__Trim( (QB.func_Str(  bStreakHits))))  + ")";
   } else {
      typedVal = Math.round( (QB.func_Val(  bInputStr)) );
      if ( bSubMode ==   0) {
         ansLine = "Answer: "  +  bInputStr + " = "  + (QB.func__Trim( (QB.func_Str(  bBombAnswer))));
      } else {
         powCheck =  1;
         var ___v7439000 = 0; ___l5918708: for ( k=  1; (1 > 0) ? ( k <=  bRootDeg) : ( k >=  bRootDeg);  k+=1) { if (QB.halted()) { return; } ___v7439000++;   if (___v7439000 % 100 == 0) { await QB.autoLimit(); }
            powCheck =  powCheck *  typedVal;
         } 
         if ( powCheck <=  999999999) {
            ansLine = "Answer: "  +  bInputStr + " ("  +  bInputStr + "^"  + (QB.func__Trim( (QB.func_Str(  bRootDeg))))  + "="  + (QB.func__Trim( (QB.func_Str( (QB.func_Int(  powCheck +  0.5))))))  + ")";
         } else {
            ansLine = "Answer: "  +  bInputStr + " (too large)";
         }
      }
   }
   QB.sub__PrintString( 16 ,   375,   (QB.func_Left(  ansLine,    40)));
   if ( bSubMode ==   0) {
      subLbl = "SUB:PRODUCT";
   } else {
      subLbl = "SUB:ROOTS";
   }
   if ( bReplayFails ==   1) {
      replayLbl = "Re-Play Fails?("  + (QB.func__Trim( (QB.func_Str(  bFailCount))))  + ")ON";
   } else {
      replayLbl = "Re-Play Fails?("  + (QB.func__Trim( (QB.func_Str(  bFailCount))))  + ")";
   }
   await sub_RegisterBtn(  8,    402,    136,    34,    subLbl,   "BMB_SUB" ,   "");
   await sub_RegisterBtn(  150,    402,    202,    34,    replayLbl,   "BMB_REPLAY" ,   "");
   if ( bSubMode ==   0) {
      if ( bProdRangeMode ==   0) {
         cfg1Lbl = "MIN:"  + (QB.func__Trim( (QB.func_Str(  bMinFac))));
         cfg2Lbl = "MAX:"  + (QB.func__Trim( (QB.func_Str(  bMaxFac))));
      } else {
         cfg1Lbl = "TBL:"  + (QB.func__Trim( (QB.func_Str(  bFixedTbl))));
         cfg2Lbl = "x 2..20";
      }
      await sub_RegisterBtn(  8,    442,    74,    34,   "RNG/TBL" ,   "BMB_RNGMODE" ,   "");
      await sub_RegisterBtn(  86,    442,    76,    34,    cfg1Lbl,   "BMB_SEL0" ,   "");
      await sub_RegisterBtn(  166,    442,    76,    34,    cfg2Lbl,   "BMB_SEL1" ,   "");
      await sub_RegisterBtn(  248,    442,    48,    34,   "-" ,   "BMB_DEC" ,   "");
      await sub_RegisterBtn(  302,    442,    50,    34,   "+" ,   "BMB_INC" ,   "");
   } else {
      cfg1Lbl = "Root:"  + (QB.func__Trim( (QB.func_Str(  bRootDeg))));
      cfg2Lbl = "MAX:"  + (QB.func__Trim( (QB.func_Str(  bRootMaxVal))));
      await sub_RegisterBtn(  8,    442,    92,    34,    cfg1Lbl,   "BMB_ROOT_CYC" ,   "");
      await sub_RegisterBtn(  106,    442,    136,    34,    cfg2Lbl,   "BMB_SEL1" ,   "");
      await sub_RegisterBtn(  248,    442,    48,    34,   "-" ,   "BMB_DEC" ,   "");
      await sub_RegisterBtn(  302,    442,    50,    34,   "+" ,   "BMB_INC" ,   "");
   }
   bw = Math.round(  53 );
   gap = Math.round(  5 );
   by = Math.round(  482 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    44,   "1" ,   "BMB_DIG" ,   "1");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    44,   "2" ,   "BMB_DIG" ,   "2");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    44,   "3" ,   "BMB_DIG" ,   "3");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    44,   "4" ,   "BMB_DIG" ,   "4");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    44,   "5" ,   "BMB_DIG" ,   "5");
   await sub_RegisterBtn(  8 +  5 * ( bw +  gap) ,    by,    bw,    44,   "DEL" ,   "BMB_BKSP" ,   "");
   by = Math.round(  532 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    44,   "6" ,   "BMB_DIG" ,   "6");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    44,   "7" ,   "BMB_DIG" ,   "7");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    44,   "8" ,   "BMB_DIG" ,   "8");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    44,   "9" ,   "BMB_DIG" ,   "9");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    44,   "0" ,   "BMB_DIG" ,   "0");
   await sub_RegisterBtn(  8 +  5 * ( bw +  gap) ,    by,    bw,    44,   "FIRE" ,   "BMB_FIRE" ,   "");
}
async function sub_RegisterBtn(x/*INTEGER*/,y/*INTEGER*/,w/*INTEGER*/,h/*INTEGER*/,lbl/*STRING*/,act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); 
/* implicit variables: */ 
   if ( btnCount >=  MAX_BTNS) {
      return;
   }
   btnCount = Math.round(  btnCount +  1 );
   QB.arrayValue(btns, [ btnCount]).value .x = Math.round(  x );
   QB.arrayValue(btns, [ btnCount]).value .y = Math.round(  y );
   QB.arrayValue(btns, [ btnCount]).value .w = Math.round(  w );
   QB.arrayValue(btns, [ btnCount]).value .h = Math.round(  h );
   QB.arrayValue(btns, [ btnCount]).value .label =  lbl;
   QB.arrayValue(btns, [ btnCount]).value .action =  act;
   QB.arrayValue(btns, [ btnCount]).value .param =  prm;
}
async function func_GetBtnColor(act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; 
var GetBtnColor = null;
/* implicit variables: */ 
   var p = 0;  /* INTEGER */ 
   ___v213707: { var ___v6522533 =  act; 
      if (___v6522533 == "PAGE") {___v689867: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v6522533 == "MODE") {___v1487340: { 
      if ((QB.func_Val(  prm))  ==   appMode) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    138,    76)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  48,    58,    76)) );
      }
      } } else if (___v6522533 == "SOUND") {___v1792063: { 
      if ( soundMuted ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  145,    52,    52)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    138,    76)) );
      }
      } } else if (___v6522533 == "RETRY_TOGGLE") {___v4661465: { 
      if ( retryOnFail ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  178,    118,    28)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      }
      } } else if (___v6522533 == "NEW") {___v9077549: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      } } else if (___v6522533 == "POOL") {___v3631422: { 
      if (QB.arrayValue(poolUsed, [(QB.func_Val(  prm))]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    42,    54)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    98,    152)) );
      }
      } } else if (___v6522533 == "OP") {___v5938431: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v6522533 == "BKSP"  || ___v6522533 ==   "CLR"  || ___v6522533 ==   "MBKSP"  || ___v6522533 ==   "CAGE_CLR"  || ___v6522533 ==   "CROSS_CLR"  || ___v6522533 ==   "MAGIC_CLR"  || ___v6522533 ==   "FUTO_CLR"  || ___v6522533 ==   "PYR_CLR"  || ___v6522533 ==   "PRIME_BKSP"  || ___v6522533 ==   "PRIME_CLR"  || ___v6522533 ==   "P250_BKSP"  || ___v6522533 ==   "P250_RST"  || ___v6522533 ==   "BMB_BKSP") {___v2986520: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  148,    54,    54)) );
      } } else if (___v6522533 == "NEW"  || ___v6522533 ==   "NONO_SIZE"  || ___v6522533 ==   "PRIME_FAC"  || ___v6522533 ==   "P250_LIST_OPEN") {___v4309905: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      } } else if (___v6522533 == "HINT"  || ___v6522533 ==   "P250_REV") {___v9811797: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  178,    118,    28)) );
      } } else if (___v6522533 == "CHECK"  || ___v6522533 ==   "MSUBMIT"  || ___v6522533 ==   "CAGE_CHK"  || ___v6522533 ==   "CROSS_CHK"  || ___v6522533 ==   "OTHER_CHK"  || ___v6522533 ==   "MAGIC_CHK"  || ___v6522533 ==   "FUTO_CHK"  || ___v6522533 ==   "PYR_CHK"  || ___v6522533 ==   "PRIME_CHK"  || ___v6522533 ==   "P250_CHK"  || ___v6522533 ==   "BMB_FIRE") {___v4264983: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  34,    138,    76)) );
      } } else if (___v6522533 == "BMB_SUB"  || ___v6522533 ==   "BMB_RNGMODE"  || ___v6522533 ==   "BMB_ROOT_CYC") {___v9903837: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v6522533 == "BMB_PAUSE") {___v367036: { 
      if ( bPaused ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  178,    118,    28)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      }
      } } else if (___v6522533 == "BMB_SPD_DN"  || ___v6522533 ==   "BMB_SPD_UP"  || ___v6522533 ==   "BMB_SPD_RST") {___v3713157: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  50,    98,    152)) );
      } } else if (___v6522533 == "BMB_REPLAY") {___v8842641: { 
      if ( bReplayFails ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  178,    118,    28)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  48,    58,    76)) );
      }
      } } else if (___v6522533 == "BMB_SEL0") {___v9825647: { 
      if ( bEditField ==   0) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  48,    58,    76)) );
      }
      } } else if (___v6522533 == "BMB_SEL1") {___v2137249: { 
      if ( bEditField ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  48,    58,    76)) );
      }
      } } else if (___v6522533 == "MAGIC_SEL") {___v6295585: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   magicSelR & ( p %  10)  ==   magicSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v6522533 == "CAGE_SEL") {___v9916157: { 
      p = Math.round( (QB.func_Val(  prm)) );
      var cr = 0;  /* INTEGER */ var cc = 0;  /* INTEGER */ var cid = 0;  /* INTEGER */ 
      cr = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      cc = Math.round(  p %  10 );
      if (QB.arrayValue(cellLocked, [ cr ,   cc]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ( cr ==   cageSelR &  cc ==   cageSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         cid = Math.round( QB.arrayValue(cageId, [ cr ,   cc]).value  %  4 );
         ___v8073301: { var ___v2642699 =  cid; 
            if (___v2642699 ==  0) {___v7825806: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  34,    42,    56)) );
            } } else if (___v2642699 ==  1) {___v9810358: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  46,    40,    62)) );
            } } else if (___v2642699 ==  2) {___v2005504: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  34,    52,    56)) );
            } } else { ___v5348656: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  52,    46,    40)) );
          }  } } 
      }
      } } else if (___v6522533 == "CROSS_SEL") {___v2408432: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   crossSelR & ( p %  10)  ==   crossSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v6522533 == "OTHER_CELL") {___v9336404: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   100)) ,   p %  100]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if (QB.arrayValue(otherGrid, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   100)) ,   p %  100]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    145,    195)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v6522533 == "PRIME_ADD") {___v6105590: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  50,    98,    152)) );
      } } else if (___v6522533 == "PYR_ADJ") {___v7513728: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v6522533 == "FUTO_SEL") {___v5017220: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   futoSelR & ( p %  10)  ==   futoSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v6522533 == "PYR_SEL") {___v6698028: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   pyrSelR & ( p %  10)  ==   pyrSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v6522533 == "MKEY") {___v956753: { 
      if ( prm ==  "+"  |  prm ==  "-"  |  prm ==  "*"  |  prm ==  "/" ) {
         GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  54,    64,    82)) );
      }
      } } else { ___v4652135: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  54,    64,    82)) );
    }  } } 
return GetBtnColor;
}
async function sub_QueueTone(freqHz/*INTEGER*/,durMs/*INTEGER*/) {
if (QB.halted()) { return; }; freqHz = Math.round(freqHz); durMs = Math.round(durMs); 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      return;
   }
   pendingToneFreq = Math.round(  freqHz );
   pendingToneDur = Math.round(  durMs );
}
async function sub_QueueWinChime() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      return;
   }
   pendingWinChime = Math.round(  3 );
}
async function sub_EmitTone(freqHz/*INTEGER*/,durMs/*INTEGER*/) {
if (QB.halted()) { return; }; freqHz = Math.round(freqHz); durMs = Math.round(durMs); 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      return;
   }
   //-------- BEGIN JS native code block --------
        try {
            if (!window._tnsAudioCtx) {
                var AC = window.AudioContext || window.webkitAudioContext;
                if (AC) { window._tnsAudioCtx = new AC(); }
            }
            var ctx = window._tnsAudioCtx;
            if (ctx) {
                if (ctx.state === "suspended") { ctx.resume(); }
                var osc = ctx.createOscillator(); var g = ctx.createGain();
                var now = ctx.currentTime; var d = durMs / 1000.0;
                osc.type = "sine"; osc.frequency.setValueAtTime(freqHz, now);
                g.gain.setValueAtTime(0.001, now);
                g.gain.exponentialRampToValueAtTime(0.18, now + 0.006);
                g.gain.exponentialRampToValueAtTime(0.001, now + d);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now); osc.stop(now + d);
            }
        } catch (e) {}
//-------- END JS native code block --------
}

}