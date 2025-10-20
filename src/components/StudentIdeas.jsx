import React from 'react';

function StudentIdeas() {
  const testimonials = [
    {
      name: 'Amandi Gamage',
      year: '2021 A/L Revision',
      content:
        'ඇත්තටම ගොඩක් සතුටුයි sir.paper එක ගත්ත ගමන් sir ව මතක් වුනෙ.sir කිව්ව වගෙම ගනන්වලට ඇදුම් අන්දල විතරයි තිබ්බෙ.Sir Guess paperswala දිපු conceptmai🔥paper eka කරද්දි හුරු ගතියක් දැනුනෙ.1st shy,2nd shy දෙකෙම paper එක කරද්දි panic වෙලා දන්න එවත් වරද්දගෙන තිබ්බ.මෙ පාර sir අපිට දිපු practice එක නිසාම ගොඩක් හොදට paper එක කරගන්න පුලුවන් වුනා.අන්තිම මොහොත වෙනකං අපිව අතරින්නැතුව අපිත් එක්කම හිටියට පින් sir.sirge හැම වැඩක්ම සාර්ථක වෙන්න කියලා හදවතින්ම ප්‍රාර්ථනා කරනවා.thank you sir❤️🔥',
    },
    {
      name: 'Sanduni Madushani',
      year: '2021 A/L Revision',
      content:
        'සර්ට ගොඩාක් පින් සර් 🥺❤️❤️ මන් 1shy එකේ esaay ප්‍රශ්න 3ක්වත් හරියට කලේ නෑ. අද essay ප්‍රශ්න 5ක් කලා. 😍මට ගොඩාක් සතුටුයි සර්. සර් කියපු විදිහටම පේපර් එක අවා ..😌🤭නිකන් සර් පේපර් එක හදලා වගේ දැනුනේ😍.. 🤩🤩zoom meeting එකේ ඉදන් ඔන්ලයින් exam එක ලිව්වා වගේ මට දැනුනේ. 😊😊.බය හිතුනේ නෑ පොඩ්ඩක්වත් සර් අපේ බය නැතිම කලා 🥺❤️ අම්මටත් ගොඩාක් සතුටුයි මන් ගිය පාරට වඩා හොදට කලා කිව්වම.. ඒ සතුට සර් නිසා තමා ඉතින් 🥺❤️❤️ මන් සර්ගේ final revision එකට ආවේ. ඒ පොඩි කාලෙට සර්ගෙන් මන් ගොඩාක් දේවල් ඉගෙන ගත්තා.සර්ට ගොඩාක් පින් 🙏🙏අහම්බෙන් හරි සර්ව මට හම්බුනේ පෙර පිනකට🥺🙏🙏🙏 සර්ගේ ඉදිරි වැඩ කටයුතු තව තවත් සාර්ථක වෙන්න කියලා මන් හදවතින්ම ප්‍රාර්ථනා කරනවා 🙏🙏🙏❤️❤️❤️ -ජීවිතයට" physics " නම් අනුරාධ සර් තමා ඉතින්',
    },
    {
      name: 'Manodya Nuwangi',
      year: '2022 A/L Revision',
      content:
        'සර් ගෙ youtube video එකක් අහම්බෙන් දැකලා තමයි සර් මේ ක්ලාස් එකට join උනේ.....ඇත්තටම මාරම class එකක් සර්.......අපිව පුදූම විදියට motivate කරනව සර්....ඇත්තටම දැන් තමයි ඵිසික්ස් ගනන් හදන්නේ.....කලින් කලේ මොනවාද කියල හිතෙනවා සර්....සර් ට ගොඩාක් පින් සර්....මේ විදිහට වැටිලා ඉන්න ළමයි ගොඩ දානවට සර්.....අනේ අනිත් විශයන් 2ටත්....සර් වගේ කෙනෙක් ඉන්නවන්ම්😥........ඇත්තටම ඵිසික්ස් අතෑරලා හිටියෙ සර්.....දැන් නම් මාරම විශ්වාසයි සර්...අනිවරෙන් A එකක් දානවමයි........සර් ට ගොඩාක් පින් සර්.......සර් ගේ physical class එකකට එනක්ම් ගොඩාක් ආසවෙන් බලන් ඉන්නවා සර්.....සර් ට ගොඩාක් පින්❤️❤️❤️',
    },
  ];

  return (
    <section id="student-ideas" className="py-12 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Student Ideas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{testimonial.name}</h3>
              <p className="text-gray-600 italic mb-2">{testimonial.year}</p>
              <p className="text-gray-700">{testimonial.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StudentIdeas;