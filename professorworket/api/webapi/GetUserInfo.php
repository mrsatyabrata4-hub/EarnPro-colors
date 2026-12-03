<?php 
	// GetUserInfo.php - FINAL FIXED VERSION (Database se Live Data)
	
	include "../../conn.php";
	include "../../functions2.php";
	
	header('Content-Type: application/json; charset=utf-8');
	header('Strict-Transport-Security: max-age=31536000');
	header('Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept, Authorization');
	header('Access-Control-Allow-Credentials: true');
	$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
	header('Access-Control-Allow-Origin: ' . $origin);
	header('vary: Origin');
	
	date_default_timezone_set("Asia/Kolkata");
	$shnunc = date("Y-m-d H:i:s");
	
	$res = [
		'code' => 11,
		'msg' => 'Method not allowed',
		'msgCode' => 12,
		'serviceNowTime' => $shnunc,
	];
	
	$shonubody = file_get_contents("php://input");
	$shonupost = json_decode($shonubody, true);
	
	// GET ya POST dono allow kar rahe hain safety ke liye
	if ($_SERVER['REQUEST_METHOD'] != 'OPTIONS') {
		
		if (isset($shonupost['language']) && isset($shonupost['random']) && isset($shonupost['signature'])) {
			
			$language = htmlspecialchars(mysqli_real_escape_string($conn, $shonupost['language']));
			$random = htmlspecialchars(mysqli_real_escape_string($conn, $shonupost['random']));
			$signature = htmlspecialchars(mysqli_real_escape_string($conn, $shonupost['signature']));
			
			// Signature Verification
			// Note: GetUserInfo me aksar frontend sirf language aur random bhejta hai
			$shonustr = '{"language":'.$language.',"random":"'.$random.'"}';
			$shonusign = strtoupper(md5($shonustr));
			
			if($shonusign == $signature){
				
				// Token Verification
				$headers = getallheaders();
				$authHeader = isset($headers['Authorization']) ? $headers['Authorization'] : (isset($headers['authorization']) ? $headers['authorization'] : '');
				
				if(!empty($authHeader)){
					$bearer = explode(" ", $authHeader);
					$author = $bearer[1];				
					$is_jwt_valid = is_jwt_valid($author);
					$data_auth = json_decode($is_jwt_valid, 1);
					
					if($data_auth['status'] === 'Success') {
						$userId = $data_auth['payload']['id'];
						
						// Basic User Data
						$data['userId'] = (int)$userId;
						$data['userName'] = '91'.$data_auth['payload']['mobile'];
						
						// ==========================================================
						// 🔥 FIRE FIX: DATABASE SE LATEST NICKNAME & PHOTO UTHANA
						// ==========================================================
						
						// Hum shonu_subjects table se 'codechorkamukala' (Nickname) aur 'avatar' (Photo) mangenge
						$userQ = $conn->query("SELECT codechorkamukala, avatar, createdate, shonullgnt FROM shonu_subjects WHERE id = '$userId'");
						
						if ($userQ && $userQ->num_rows > 0) {
							$userRow = $userQ->fetch_assoc();
							
							// 1. Nickname Set karo
							$data['nickName'] = !empty($userRow['codechorkamukala']) ? $userRow['codechorkamukala'] : $data_auth['payload']['codechorkamukala'];
							
							// 2. Photo (Avatar) Set karo (Agar khali hai to '1' default)
							$data['userPhoto'] = !empty($userRow['avatar']) ? $userRow['avatar'] : '1';
							
							// Extra dates bhi yahi se le lete hain
							$createDate = $userRow['createdate'];
							$loginDate = $userRow['shonullgnt'];
							
						} else {
							// Agar DB fail ho jaye (Backup)
							$data['nickName'] = $data_auth['payload']['codechorkamukala'];
							$data['userPhoto'] = '1'; 
							$createDate = date("Y-m-d H:i:s");
							$loginDate = date("Y-m-d H:i:s");
						}
						// ==========================================================
						
						// Wallet Balance Fetch
						$balquery = "SELECT motta FROM shonu_kaichila WHERE balakedara = '$userId'";
						$balresult = $conn->query($balquery);
						if($balresult && $balrow = $balresult->fetch_assoc()){
							$data['amount'] = $balrow['motta'];
						} else {
							$data['amount'] = 0.00;
						}
						
						// USDT Rate
						$rateQ = $conn->query("SELECT rate FROM tbl_pg WHERE value = 'usdt' LIMIT 1");
						if($rateQ && $rRow = $rateQ->fetch_assoc()){
							$data['uRate'] = (float)$rRow['rate'];
						} else {
							$data['uRate'] = 90.0; // Default
						}
						
						// Notifications Count
						$countQuery = "SELECT COUNT(*) AS total_notifications FROM notification WHERE user_id = '$userId' AND state = 0";
						$countResult = $conn->query($countQuery);
						$unRead = 0;
						if ($countResult) {
							$row = $countResult->fetch_assoc();
							$unRead = (int)$row['total_notifications'];
						}
						
						// Response Sign Generation
						$knbdstr = '{"userId":'.$data['userId'].',"userPhoto":"'.$data['userPhoto'].'","userName":'.$data['userName'].',"nickName":"'.$data['nickName'].'","createdate":"'.$createDate.'"}';
						$data['sign'] = strtoupper(hash('sha256', $knbdstr));
						
						// Baki Default Values
						$data['amountofCode'] = 0.00;
						$data['isWithdraw'] = null;
						$data['message'] = null;
						$data['withdrawCount'] = 0;
						$data['addTime'] = $createDate;
						$data['userLoginDate'] = $loginDate; 
						$data['startTime'] = null;
						$data['endTime'] = null;
						$data['fee'] = 0.0;
						$data['unRead'] = $unRead;
						$data['facebookAppID'] = null;
						$data['googleAppID'] = null;
						$data['twitterAppID'] = null;
						$data['keyCode'] = null;
						$data['trxRate'] = 10.0;
						$data['uGold'] = 0.00;
						$data['googleVerify'] = 0;
						$data['isvalidator'] = 0;
						$data['isRePwd'] = '1';
						$data['integral'] = 0;
						$data['isOpenPointMall'] = '0';
						$data['isOpenAmountOfCode'] = '1';
						$data['isOpenOfficialRechargeInputDialog'] = '0';
						$data['isAllowUserAddUSDT'] = '1';
						$data['isShowWalletTotalCT'] = '0';
						$data['isShowRechargeBankList'] = '0';
						$data['isPopupCommissionSwitch'] = '0';
						
						// Permissions / Groups
						$data['groupDataShowAuth'] = [];
						$ids = [11, 12, 15, 16, 17, 18, 19, 20];
						foreach($ids as $idx => $gid){
							$data['groupDataShowAuth'][$idx]['id'] = $gid;
							$data['groupDataShowAuth'][$idx]['isShow'] = true;
						}
						
						$data['verifyMethods']['mobile'] = $data['userName'];
						$data['verifyMethods']['email'] = '';
						$data['verifyMethods']['google'] = '0';
						$data['regType'] = 1;

						for($i=0; $i<=9; $i++) { $data['userGroupAuth'][$i] = (string)$i; }
						
						$data['bindReward'] = 0.0;
						$data['isGoogle'] = '0';
						$data['isOpenChampion'] = '0';
						$data['isAllowWithdraw'] = 1;
						
						// Success Response
						$res['data'] = $data;
						$res['code'] = 0;
						$res['msg'] = 'Succeed';
						$res['msgCode'] = 0;
						http_response_code(200);
						echo json_encode($res);					
					}
					else{
						$res['code'] = 4;
						$res['msg'] = 'Token Expired';
						$res['msgCode'] = 2;
						http_response_code(401);
						echo json_encode($res);					
					}
				} else {
					$res['code'] = 4;
					$res['msg'] = 'Auth Header Missing';
					http_response_code(401);
					echo json_encode($res);
				}
			}
			else{
				$res['code'] = 5;
				$res['msg'] = 'Wrong signature';
				$res['msgCode'] = 3;
				echo json_encode($res);				
			}
		}
		else{
			$res['code'] = 7;
			$res['msg'] = 'Param is Invalid';
			$res['msgCode'] = 6;
			echo json_encode($res);			
		}		
	}
	else{
		$res['code'] = 11;
		$res['msg'] = 'Method not allowed';
		$res['msgCode'] = 12;
		http_response_code(405);
		echo json_encode($res);		
	}
?>