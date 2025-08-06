import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Gift, Award, Diamond, Zap, Crown } from "lucide-react";
import type { VirtualReward } from "@shared/schema";

interface VirtualRewardsProps {
  rewards: VirtualReward[];
}

const iconMap = {
  Gift,
  Award,
  Diamond,
  Zap,
  Crown
};

const rarityColors = {
  common: "bg-gray-100 text-gray-800 border-gray-200",
  rare: "bg-blue-100 text-blue-800 border-blue-200",
  epic: "bg-purple-100 text-purple-800 border-purple-200",
  legendary: "bg-yellow-100 text-yellow-800 border-yellow-200"
};

export default function VirtualRewards({ rewards }: VirtualRewardsProps) {
  return (
    <Card className="bg-white border-green-200">
      <CardHeader>
        <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
          <Gift className="h-5 w-5 text-green-600" />
          Virtual Rewards ({rewards.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        {rewards.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Gift className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No rewards earned yet!</p>
            <p className="text-sm">Complete milestones to earn exclusive rewards.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rewards.map((reward) => {
              const IconComponent = iconMap[reward.rewardIcon as keyof typeof iconMap] || Gift;
              const rarityClass = rarityColors[reward.rewardRarity as keyof typeof rarityColors] || rarityColors.common;
              
              return (
                <div
                  key={reward.id}
                  className={`p-4 border-2 rounded-lg transition-all hover:shadow-md ${
                    reward.isEquipped ? 'border-green-400 bg-green-50' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-100 rounded-full">
                      <IconComponent className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900 text-sm">
                          {reward.rewardName}
                        </h3>
                        <Badge className={`text-xs ${rarityClass}`}>
                          {reward.rewardRarity}
                        </Badge>
                      </div>
                      
                      <p className="text-xs text-gray-600 mb-2">
                        {reward.rewardDescription}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-gray-500">
                          Earned {reward.earnedAt ? new Date(reward.earnedAt).toLocaleDateString() : 'Recently'}
                        </div>
                        
                        {reward.isEquipped && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                            Equipped
                          </Badge>
                        )}
                      </div>
                      
                      <div className="mt-2 text-xs font-medium text-gray-700">
                        Type: {reward.rewardType.replace('_', ' ').toUpperCase()}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}