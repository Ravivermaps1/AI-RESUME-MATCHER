
import { CheckCircle, AlertCircle, Target } from "lucide-react";

function MatchResult({ result }) {
  if (!result) return null;

  const score = result.match_percentage ?? 0;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">

      <div className="flex items-center gap-2">
        <Target className="text-blue-600" size={22} />

        <h2 className="text-xl font-bold text-slate-900">
          Resume Match Results
        </h2>
      </div>

      {/* Score */}
      <div className="text-center py-6 bg-blue-50 rounded-2xl">

        <div className="text-5xl font-bold text-blue-600">
          {score.toFixed(2)}%
        </div>

        <p className="text-slate-500 mt-2">
          Overall Text and Skill Match Score
        </p>

      </div>

      {/* Matched Skills */}
      <div>
        <h3 className="font-bold text-slate-800 mb-3">
          Matched Skills
        </h3>

        <div className="flex flex-wrap gap-2">
          {(result.matched_skills || []).map((skill) => (
            <span
              key={skill}
              className="bg-green-100 text-green-700 px-3 py-2 rounded-lg text-sm flex items-center gap-2"
            >
              <CheckCircle size={15} />
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Missing Skills */}
      <div>
        <h3 className="font-bold text-slate-800 mb-3">
          Missing Skills
        </h3>

        <div className="flex flex-wrap gap-2">
          {(result.missing_skills || []).map((skill) => (
            <span
              key={skill}
              className="bg-red-100 text-red-700 px-3 py-2 rounded-lg text-sm flex items-center gap-2"
            >
              <AlertCircle size={15} />
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Skill Score */}
      <div>
        <div className="flex justify-between text-sm mb-2">
          <span className="text-slate-600">
            Skill Match
          </span>

          <strong>
            {result.skill_match_percentage ?? 0}%
          </strong>
        </div>

        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full"
            style={{
              width: `${Math.min(100, Math.max(0, result.skill_match_percentage ?? 0))}%`
            }}
          />
        </div>
      </div>

    </div>
  );
}

export default MatchResult;
