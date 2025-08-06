import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Copy, Users, Gift, Percent } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function ReferralsPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [copiedText, setCopiedText] = useState("");

  // Get user's referral code and link
  const { data: referralData, isLoading: loadingCode } = useQuery({
    queryKey: ["/api/referrals/my-code"],
  });

  // Get user's referrals
  const { data: referrals = [], isLoading: loadingReferrals } = useQuery({
    queryKey: ["/api/referrals/my-referrals"],
  });

  // Get user's discount codes
  const { data: discounts = [], isLoading: loadingDiscounts } = useQuery({
    queryKey: ["/api/referrals/my-discounts"],
  });

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedText(type);
      toast({
        title: "Copied!",
        description: `${type} copied to clipboard`,
      });
      setTimeout(() => setCopiedText(""), 2000);
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getDiscountStatus = (discount: any) => {
    if (discount.isUsed) return { label: "Used", variant: "secondary" as const };
    if (new Date() > new Date(discount.expiresAt)) return { label: "Expired", variant: "destructive" as const };
    return { label: "Available", variant: "default" as const };
  };

  if (loadingCode || loadingReferrals || loadingDiscounts) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="h-48 bg-gray-200 rounded"></div>
              <div className="h-48 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Referral Program</h1>
          <p className="text-gray-600">
            Invite friends and earn 15% off your next renewal. Your friends get 15% off their first purchase!
          </p>
        </div>

        {/* Referral Link Card */}
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Copy className="h-5 w-5 text-green-600" />
                Your Referral Code
              </CardTitle>
              <CardDescription>
                Share this code with friends to give them 15% off
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  value={(referralData as any)?.code || ""}
                  readOnly
                  className="font-mono"
                />
                <Button
                  onClick={() => copyToClipboard((referralData as any)?.code || "", "Referral Code")}
                  variant="outline"
                  size="sm"
                >
                  {copiedText === "Referral Code" ? "Copied!" : "Copy"}
                </Button>
              </div>
              
              <div className="flex gap-2">
                <Input
                  value={(referralData as any)?.link || ""}
                  readOnly
                  className="text-sm"
                />
                <Button
                  onClick={() => copyToClipboard((referralData as any)?.link || "", "Referral Link")}
                  variant="outline"
                  size="sm"
                >
                  {copiedText === "Referral Link" ? "Copied!" : "Copy"}
                </Button>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Total Uses:</span>
                <Badge variant="secondary">{(referralData as any)?.totalUses || 0}</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Stats Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                Referral Stats
              </CardTitle>
              <CardDescription>
                Your referral performance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{(referrals as any)?.length || 0}</div>
                  <div className="text-sm text-gray-600">Friends Referred</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {((discounts as any) || []).filter((d: any) => !d.isUsed && new Date() < new Date(d.expiresAt)).length}
                  </div>
                  <div className="text-sm text-gray-600">Available Discounts</div>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <div className="text-sm text-gray-600 mb-2">How it works:</div>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>• Share your referral code with friends</li>
                  <li>• They get 15% off their first purchase</li>
                  <li>• You get 15% off your next renewal</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Your Discount Codes */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gift className="h-5 w-5 text-green-600" />
              Your Discount Codes
            </CardTitle>
            <CardDescription>
              Discount codes you've earned from referrals
            </CardDescription>
          </CardHeader>
          <CardContent>
            {((discounts as any) || []).length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No discount codes yet. Start referring friends to earn discounts!
              </p>
            ) : (
              <div className="space-y-3">
                {((discounts as any) || []).map((discount: any) => (
                  <div
                    key={discount.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <Percent className="h-5 w-5 text-green-600" />
                      <div>
                        <div className="font-mono text-sm font-medium">{discount.code}</div>
                        <div className="text-sm text-gray-600">{discount.description}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={getDiscountStatus(discount).variant}>
                        {getDiscountStatus(discount).label}
                      </Badge>
                      <div className="text-right">
                        <div className="font-semibold text-green-600">
                          {discount.discountValue}% OFF
                        </div>
                        <div className="text-xs text-gray-500">
                          Expires: {formatDate(discount.expiresAt)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Referred Friends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-green-600" />
              Friends You've Referred
            </CardTitle>
            <CardDescription>
              People who signed up using your referral code
            </CardDescription>
          </CardHeader>
          <CardContent>
            {((referrals as any) || []).length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No referrals yet. Share your code to start earning!
              </p>
            ) : (
              <div className="space-y-3">
                {((referrals as any) || []).map((referral: any) => (
                  <div
                    key={referral.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <Users className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium">Friend #{referral.id}</div>
                        <div className="text-sm text-gray-600">
                          Joined: {formatDate(referral.createdAt)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={referral.discountUsed ? "secondary" : "default"}>
                        {referral.discountUsed ? "Used Discount" : "Discount Available"}
                      </Badge>
                      <Badge variant={referral.referrerRewardClaimed ? "secondary" : "outline"}>
                        {referral.referrerRewardClaimed ? "Reward Claimed" : "Reward Earned"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}