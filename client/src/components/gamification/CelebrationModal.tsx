import React, { useEffect, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import AchievementBadge from "./AchievementBadge";
import Confetti from "react-confetti";
import { X, Sparkles } from "lucide-react";

interface Achievement {
  id: number;
  title: string;
  description: string;
  badgeIcon: string;
  badgeColor: string;
  points: number;
}

interface CelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  achievement?: Achievement;
  levelUp?: {
    newLevel: number;
    pointsEarned: number;
  };
  milestone?: {
    title: string;
    description: string;
    pointsEarned: number;
  };
}

export default function CelebrationModal({
  isOpen,
  onClose,
  achievement,
  levelUp,
  milestone
}: CelebrationModalProps) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (isOpen) {
      setShowConfetti(true);
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
      
      // Stop confetti after 3 seconds
      const timer = setTimeout(() => {
        setShowConfetti(false);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const getCelebrationContent = () => {
    if (achievement) {
      return {
        title: "🎉 Achievement Unlocked!",
        subtitle: achievement.title,
        description: achievement.description,
        points: achievement.points,
        icon: achievement.badgeIcon,
        color: achievement.badgeColor
      };
    }
    
    if (levelUp) {
      return {
        title: "🚀 Level Up!",
        subtitle: `Level ${levelUp.newLevel}`,
        description: "You've reached a new level! Keep up the great work!",
        points: levelUp.pointsEarned,
        icon: "crown",
        color: "gold"
      };
    }
    
    if (milestone) {
      return {
        title: "🎯 Milestone Reached!",
        subtitle: milestone.title,
        description: milestone.description,
        points: milestone.pointsEarned,
        icon: "target",
        color: "purple"
      };
    }
    
    return {
      title: "🎉 Congratulations!",
      subtitle: "Great Job!",
      description: "You're making excellent progress!",
      points: 0,
      icon: "star",
      color: "blue"
    };
  };

  const content = getCelebrationContent();

  return (
    <>
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={200}
          gravity={0.3}
        />
      )}
      
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md bg-gradient-to-br from-blue-50 to-purple-50 border-0">
          <div className="flex justify-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="text-center space-y-6 pb-6">
            {/* Animated sparkles */}
            <div className="relative">
              <Sparkles className="h-8 w-8 text-yellow-500 absolute -top-2 -left-2 animate-pulse" />
              <Sparkles className="h-6 w-6 text-purple-500 absolute -top-1 -right-4 animate-ping" />
              <Sparkles className="h-4 w-4 text-blue-500 absolute top-2 right-0 animate-bounce" />
            </div>
            
            {/* Main content */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">
                {content.title}
              </h2>
              
              <AchievementBadge
                icon={content.icon}
                color={content.color}
                title={content.subtitle}
                size="lg"
                showAnimation={true}
              />
              
              <p className="text-gray-600 text-lg">
                {content.description}
              </p>
              
              {content.points > 0 && (
                <Badge className="text-lg px-4 py-2 bg-green-100 text-green-800">
                  +{content.points} Points Earned!
                </Badge>
              )}
            </div>
            
            {/* Action buttons */}
            <div className="flex gap-3 justify-center pt-4">
              <Button
                onClick={onClose}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                Continue Learning
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}